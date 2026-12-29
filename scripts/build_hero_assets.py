"""Generate cleaned cartoon portrait, 3D depth/normal/edge maps, and crisp static ASCII fallback.

Inputs:
  public/images/Portrait_AI.png (untouched original)

Outputs (in public/hero/):
  aby-portrait-clean.png    (768x960 RGBA transparent cutout, no navy bg, no watermark)
  aby-portrait-data.png     (768x960 RGBA packed: R=calibrated lum, G=3D depth, B=edge strength, A=alpha)
  aby-portrait-normals.png  (768x960 RGB tangent-space 3D normal map)
  aby-ascii-static.png      (960x1200 crisp static ASCII portrait matching shader palette & ramp)
"""

from __future__ import annotations

from collections import deque
from pathlib import Path
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC_PATH = ROOT / "public" / "images" / "Portrait_AI.png"
OUT_DIR = ROOT / "public" / "hero"

TARGET_W = 768
TARGET_H = 960


def estimate_bg_per_row(arr: np.ndarray) -> np.ndarray:
    """Estimate smooth vertical navy background RGB per row using clean top/side strips."""
    h, w, _ = arr.shape
    ys = np.arange(0, 980, dtype=np.float32)
    samples = []
    for y in range(0, 980):
        strip = np.concatenate([arr[y, :18, :], arr[y, w - 18 :, :]], axis=0)
        samples.append(np.median(strip, axis=0))
    samples = np.asarray(samples, dtype=np.float32)

    bg_rows = np.zeros((h, 3), dtype=np.float32)
    all_y = np.arange(h, dtype=np.float32)
    for c in range(3):
        coef = np.polyfit(ys, samples[:, c], 1)
        bg_rows[:, c] = np.clip(np.polyval(coef, all_y), 0, 255)
    return bg_rows


def build_clean_alpha(arr: np.ndarray, bg_rows: np.ndarray) -> np.ndarray:
    """Flood-fill background mask from image edges using color distance + navy chroma."""
    h, w, _ = arr.shape
    bg = bg_rows[:, None, :]
    diff = np.linalg.norm(arr - bg, axis=2)

    # Background is strongly blue-dominant (B - R ~ 50, B - G ~ 33).
    # Aby's hair is neutral dark warm-charcoal (B - R ~ 0..6), skin is warm (R > B), shirt is sage-neutral.
    blue_excess = (arr[:, :, 2] - arr[:, :, 0]) + 0.5 * (arr[:, :, 2] - arr[:, :, 1])
    bg_candidate = (diff < 34.0) & (blue_excess > 24.0)

    # Flood fill from top border and left/right borders above shoulders (y < 1040)
    visited = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()

    for x in range(w):
        if bg_candidate[0, x]:
            visited[0, x] = True
            q.append((0, x))
    for y in range(min(h, 1060)):
        if bg_candidate[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if bg_candidate[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and bg_candidate[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    fg_hard = (~visited).astype(np.float32)

    # Soft matte on a tight 3-pixel boundary band around the foreground edge
    fg_img = Image.fromarray((fg_hard * 255).astype(np.uint8), mode="L")
    eroded = np.asarray(fg_img.filter(ImageFilter.MinFilter(5)), dtype=np.float32) / 255.0
    dilated = np.asarray(fg_img.filter(ImageFilter.MaxFilter(5)), dtype=np.float32) / 255.0
    edge_band = (dilated - eroded) > 0.01

    soft_alpha = fg_hard.copy()
    # In the narrow edge band, use smooth distance to background color for anti-aliased edge
    edge_ramp = np.clip((diff - 12.0) / 24.0, 0.0, 1.0)
    # Keep background pixels outside flood fill at 0 if clearly navy
    edge_ramp = np.where(visited & (diff < 22.0), 0.0, edge_ramp)
    soft_alpha = np.where(edge_band, edge_ramp, fg_hard)

    # Gentle 0.8px blur for clean anti-aliased silhouette
    alpha_img = Image.fromarray(np.clip(soft_alpha * 255, 0, 255).astype(np.uint8), mode="L")
    alpha_smooth = np.asarray(alpha_img.filter(ImageFilter.GaussianBlur(0.8)), dtype=np.float32) / 255.0
    # Restore solid interior so inner hair/skin stays 100% opaque
    alpha_final = np.where(eroded > 0.99, 1.0, np.where(dilated < 0.01, 0.0, alpha_smooth))
    return np.clip(alpha_final, 0.0, 1.0)


def remove_shirt_watermark(rgb: np.ndarray) -> np.ndarray:
    """Remove the faint 4-point Gemini sparkle watermark in bottom-right sage shirt."""
    out = rgb.copy()
    y0, y1, x0, x1 = 1190, 1315, 595, 705
    patch = out[y0:y1, x0:x1].copy()

    # Smooth reference of local shirt fabric via wide median-like blur from border pixels
    lum = 0.299 * patch[:, :, 0] + 0.587 * patch[:, :, 1] + 0.114 * patch[:, :, 2]
    # Fit a 2D linear plane to the border of the patch (clean shirt cloth shading)
    ph, pw = lum.shape
    yy, xx = np.mgrid[0:ph, 0:pw]
    border = (yy < 16) | (yy >= ph - 16) | (xx < 16) | (xx >= pw - 16)
    A = np.stack([np.ones_like(xx[border]), xx[border], yy[border]], axis=1).astype(np.float32)
    A_all = np.stack([np.ones_like(xx), xx, yy], axis=2).reshape(-1, 3).astype(np.float32)

    plane = np.zeros_like(patch)
    for c in range(3):
        coef, *_ = np.linalg.lstsq(A, patch[:, :, c][border], rcond=None)
        plane[:, :, c] = (A_all @ coef).reshape(ph, pw)

    # Detect pixels brighter than the fitted shirt shading plane (the pale sparkle)
    plane_lum = 0.299 * plane[:, :, 0] + 0.587 * plane[:, :, 1] + 0.114 * plane[:, :, 2]
    sparkle_mask = (lum - plane_lum) > 5.0
    mask_img = Image.fromarray((sparkle_mask.astype(np.uint8) * 255), mode="L")
    mask_soft = (
        np.asarray(
            mask_img.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(3.0)),
            dtype=np.float32,
        )
        / 255.0
    )
    out[y0:y1, x0:x1] = patch * (1.0 - mask_soft[:, :, None]) + plane * mask_soft[:, :, None]
    return out


def decontaminate_edges(rgb: np.ndarray, alpha: np.ndarray, bg_rows: np.ndarray) -> np.ndarray:
    """Remove blue halo spill from semi-transparent silhouette pixels."""
    out = rgb.copy()
    bg = bg_rows[:, None, :]
    semi = (alpha > 0.02) & (alpha < 0.96)
    a3 = np.maximum(alpha[:, :, None], 0.25)
    unmixed = np.clip((out - (1.0 - alpha[:, :, None]) * bg) / a3, 0, 255)
    out = np.where(semi[:, :, None], unmixed, out)
    # Zero RGB fully outside mask for clean premultiply-free sampling
    out = np.where(alpha[:, :, None] < 0.01, 0.0, out)
    return out


def crop_and_frame(rgb: np.ndarray, alpha: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Crop hero bust cleanly and pad sides slightly so 3D rotation never clips hair/ears."""
    # Source is 768x1365. Hair top ~226, bottom shirt ~1365.
    # Crop y=160..1355 (h=1195), pad left/right by 94px each -> 956x1195 (exact 4:5 = 0.80!)
    y_top, y_bot = 160, 1355
    crop_rgb = rgb[y_top:y_bot, :, :]
    crop_a = alpha[y_top:y_bot, :]

    pad_x = 94
    ch, cw = crop_a.shape
    canvas_rgb = np.zeros((ch, cw + pad_x * 2, 3), dtype=np.float32)
    canvas_a = np.zeros((ch, cw + pad_x * 2), dtype=np.float32)
    canvas_rgb[:, pad_x : pad_x + cw, :] = crop_rgb
    canvas_a[:, pad_x : pad_x + cw] = crop_a

    # Softly taper shoulders into an organic sculpted bust arc (no flat vertical rectangle edges!)
    hh, ww = canvas_a.shape
    yy, xx = np.mgrid[0:hh, 0:ww].astype(np.float32)
    # Rounded elliptical lower-bust vignette strictly on the shirt/shoulder zone (y > 760)
    cx = ww * 0.5
    shoulder_zone = np.clip((yy - 760.0) / 140.0, 0.0, 1.0)
    # Elliptical distance centered around upper chest so shoulders curve naturally downward
    rx = cw * 0.48
    ry = 395.0
    cy_bust = 840.0
    ell_d = np.sqrt(((xx - cx) / rx) ** 2 + (np.maximum(0.0, yy - cy_bust) / ry) ** 2)
    bust_fade = np.clip((1.03 - ell_d) / 0.16, 0.0, 1.0)
    bust_fade = bust_fade * bust_fade * (3.0 - 2.0 * bust_fade)
    canvas_a *= 1.0 - shoulder_zone * (1.0 - bust_fade)

    # Gentle bottom fade on lowest 9% so bust anchors gracefully into hero dark floor
    bot_fade = np.clip((hh - 1 - yy) / (hh * 0.095), 0.0, 1.0)
    bot_fade = bot_fade * bot_fade * (3.0 - 2.0 * bot_fade)
    canvas_a *= bot_fade

    # Resize to 768x960 using high-quality Lanczos on premultiplied RGBA to avoid dark/bright fringes
    rgba = np.dstack([np.clip(canvas_rgb, 0, 255), np.clip(canvas_a * 255, 0, 255)]).astype(np.uint8)
    pil_rgba = Image.fromarray(rgba, mode="RGBA").resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)
    out_arr = np.asarray(pil_rgba, dtype=np.float32)
    return out_arr[:, :, :3], out_arr[:, :, 3] / 255.0


def build_depth_and_normals(rgb: np.ndarray, alpha: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    """Construct sculpted 3D depth map, tangent normal map, calibrated luminance, and edge map."""
    h, w = alpha.shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = (xx / w) * 2.0 - 1.0  # -1..1
    ny = (yy / h) * 2.0 - 1.0  # -1..1

    # 1. Perceptual luminance (0..1)
    lum = (0.299 * rgb[:, :, 0] + 0.587 * rgb[:, :, 1] + 0.114 * rgb[:, :, 2]) / 255.0

    # 2. Smooth silhouette inflation via multi-scale Gaussian blur of alpha
    a_img = Image.fromarray(np.clip(alpha * 255, 0, 255).astype(np.uint8), mode="L")
    b1 = np.asarray(a_img.filter(ImageFilter.GaussianBlur(14)), dtype=np.float32) / 255.0
    b2 = np.asarray(a_img.filter(ImageFilter.GaussianBlur(38)), dtype=np.float32) / 255.0
    b3 = np.asarray(a_img.filter(ImageFilter.GaussianBlur(78)), dtype=np.float32) / 255.0
    sil_inflate = np.clip(0.32 * b1 + 0.38 * b2 + 0.30 * b3, 0.0, 1.0)
    sil_inflate = np.power(sil_inflate, 0.65)

    # 3. Anatomical 3D bust geometry mapped to Aby's exact landmarks in cropped 768x960 frame:
    # Let's verify exact normalized coords from source:
    # source y_top=160, h=1195 -> cropped y_norm = (y_src - 160) / 1195
    # Hair top: (226-160)/1195 = 0.055  (ny = -0.89)
    # Eyebrows: ~565 -> 0.339           (ny = -0.32)
    # Eyes:     ~645 -> 0.406           (ny = -0.19)
    # Nose tip: ~760 -> 0.502           (ny =  0.00)
    # Smile:    ~855 -> 0.582           (ny = +0.16)
    # Chin:     ~940 -> 0.653           (ny = +0.31)
    # Neck:     ~1020 -> 0.720          (ny = +0.44)
    # Collar:   ~1120 -> 0.803          (ny = +0.61)
    def gauss2d(cx: float, cy: float, sx: float, sy: float) -> np.ndarray:
        return np.exp(-0.5 * (((nx - cx) / sx) ** 2 + ((ny - cy) / sy) ** 2))

    # Main cranial & face dome (broad, balanced sculptural volume)
    head_dome = 0.62 * gauss2d(0.0, -0.10, 0.47, 0.52)
    # Forehead & hair crown fullness (hair sits forward over upper head)
    hair_crown = 0.25 * gauss2d(0.02, -0.52, 0.46, 0.25)
    # Front curved hair lock on viewer's right forehead
    hair_lock = 0.14 * gauss2d(0.16, -0.34, 0.14, 0.16)
    # Cheekbone & mid-face roundness
    cheeks = 0.21 * (gauss2d(-0.21, -0.02, 0.20, 0.18) + gauss2d(0.21, -0.02, 0.20, 0.18))
    # Sculpted nose bridge + balanced nose tip peak (strongest 3D parallax point without harsh hotspot)
    nose_bridge = 0.14 * gauss2d(0.0, -0.11, 0.075, 0.14)
    nose_tip = 0.15 * gauss2d(0.0, 0.005, 0.085, 0.075)
    # Subtle brow ridge
    brow_ridge = 0.08 * (gauss2d(-0.17, -0.31, 0.13, 0.045) + gauss2d(0.17, -0.31, 0.13, 0.045))
    # Orbital eye socket recess (makes eyes sit naturally inside the skull)
    eye_sockets = -0.09 * (gauss2d(-0.18, -0.20, 0.11, 0.065) + gauss2d(0.18, -0.20, 0.11, 0.065))
    # Lips & chin volume
    lips = 0.11 * gauss2d(0.0, 0.165, 0.13, 0.055)
    chin = 0.14 * gauss2d(0.0, 0.275, 0.18, 0.09)
    # Neck recess behind jaw so chin genuinely overlaps neck during mouse parallax!
    neck_recess = -0.24 * gauss2d(0.0, 0.47, 0.24, 0.14)
    # Forward shirt chest & collar lapels
    chest = 0.34 * gauss2d(0.0, 0.84, 0.72, 0.34)
    collar = 0.12 * (gauss2d(-0.26, 0.62, 0.15, 0.14) + gauss2d(0.26, 0.62, 0.15, 0.14))

    # Micro-relief from smoothed luminance (hair waves, lip crease, collar folds)
    lum_img = Image.fromarray(np.clip(lum * 255, 0, 255).astype(np.uint8), mode="L")
    lum_smooth = np.asarray(lum_img.filter(ImageFilter.GaussianBlur(6.0)), dtype=np.float32) / 255.0
    micro_relief = (lum_smooth - 0.5) * 0.10

    raw_depth = (
        0.30 * sil_inflate
        + head_dome
        + hair_crown
        + hair_lock
        + cheeks
        + nose_bridge
        + nose_tip
        + brow_ridge
        + eye_sockets
        + lips
        + chin
        + neck_recess
        + chest
        + collar
        + micro_relief
    )
    # Normalize strictly inside foreground
    fg_mask = alpha > 0.15
    d_min = float(np.percentile(raw_depth[fg_mask], 2))
    d_max = float(np.percentile(raw_depth[fg_mask], 99.5))
    depth = np.clip((raw_depth - d_min) / max(d_max - d_min, 1e-4), 0.0, 1.0)
    # Smooth depth lightly for silky 3D lighting normals
    depth_img = Image.fromarray(np.clip(depth * 255, 0, 255).astype(np.uint8), mode="L")
    depth = np.asarray(depth_img.filter(ImageFilter.GaussianBlur(4.0)), dtype=np.float32) / 255.0
    depth = depth * np.clip(alpha * 1.4, 0.0, 1.0)

    # 4. Tangent-space Normal Map from depth gradient (central differences)
    dz_dy, dz_dx = np.gradient(depth)
    normal_strength = 48.0
    nx_map = -dz_dx * normal_strength
    ny_map = -dz_dy * normal_strength
    nz_map = np.ones_like(depth)
    n_len = np.sqrt(nx_map**2 + ny_map**2 + nz_map**2) + 1e-6
    normals = np.dstack([nx_map / n_len, ny_map / n_len, nz_map / n_len])
    normals_rgb = np.clip((normals * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)

    # 5. Sobel Edge Magnitude for crisp facial features & silhouette ("tepi wajah tegas")
    lum_soft = np.asarray(lum_img.filter(ImageFilter.GaussianBlur(1.1)), dtype=np.float32) / 255.0
    gx = (
        np.roll(lum_soft, -1, axis=1)
        - np.roll(lum_soft, 1, axis=1)
        + 0.5 * (np.roll(np.roll(lum_soft, -1, axis=0), -1, axis=1) - np.roll(np.roll(lum_soft, -1, axis=0), 1, axis=1))
        + 0.5 * (np.roll(np.roll(lum_soft, 1, axis=0), -1, axis=1) - np.roll(np.roll(lum_soft, 1, axis=0), 1, axis=1))
    )
    gy = (
        np.roll(lum_soft, -1, axis=0)
        - np.roll(lum_soft, 1, axis=0)
        + 0.5 * (np.roll(np.roll(lum_soft, -1, axis=0), -1, axis=1) - np.roll(np.roll(lum_soft, 1, axis=0), -1, axis=1))
        + 0.5 * (np.roll(np.roll(lum_soft, -1, axis=0), 1, axis=1) - np.roll(np.roll(lum_soft, 1, axis=0), 1, axis=1))
    )
    # Also include silhouette edge from alpha gradient
    ag_y, ag_x = np.gradient(alpha)
    alpha_edge = np.sqrt(ag_x**2 + ag_y**2) * 2.6
    edge_mag = np.clip(np.sqrt(gx**2 + gy**2) * 3.2 + alpha_edge, 0.0, 1.0)
    # Suppress tiny noise below threshold
    edge_mag = np.clip((edge_mag - 0.14) / 0.55, 0.0, 1.0) * (alpha > 0.08)

    # 6. Calibrated facial luminance so hair/brows/eyes stay deep & dense while skin & sclera shine cleanly
    # Slight S-curve contrast lift around midtones
    cal_lum = np.clip((lum - 0.05) / 0.88, 0.0, 1.0)
    cal_lum = np.where(
        cal_lum < 0.35,
        cal_lum * 0.82,  # deepen hair/brows/pupils for unmistakable dark density
        0.287 + (cal_lum - 0.35) * 1.10,  # brighten skin, highlights, sclera
    )
    cal_lum = np.clip(cal_lum, 0.0, 1.0) * (alpha > 0.02)

    return cal_lum, depth, edge_mag, normals_rgb


def render_static_ascii(cal_lum: np.ndarray, depth: np.ndarray, edge_mag: np.ndarray, alpha: np.ndarray, normals_rgb: np.ndarray) -> Image.Image:
    """Render high-res static ASCII portrait (960x1200) matching the Whitewash + Olive + Bougainvillea Pink shader.
    Keeps the EXACT approved ASCII shape, density ramp, and proportions on #EBE7E2 paper.
    """
    out_w, out_h = 960, 1200
    cols = 96
    rows = 110
    cell_w = out_w / cols
    cell_h = out_h / rows

    h, w = alpha.shape
    normals = (normals_rgb.astype(np.float32) / 255.0) * 2.0 - 1.0
    light_dir = np.array([-0.24, -0.32, 0.92], dtype=np.float32)
    light_dir /= np.linalg.norm(light_dir)
    ndotl_map = np.clip(np.sum(normals * light_dir[None, None, :], axis=2), 0.0, 1.0)

    # Whitewash ground (#EBE7E2 = 235, 231, 226) with subtle Olive sculptural shadow inside bust
    shadow_zone = (1.0 - np.clip(ndotl_map, 0.0, 1.0)) * np.clip((alpha - 0.30) / 0.70, 0.0, 1.0)
    shadow_blur = np.asarray(
        Image.fromarray(np.clip(shadow_zone * 255, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(12)),
        dtype=np.float32,
    ) / 255.0
    bg_arr = np.zeros((h, w, 3), dtype=np.float32)
    bg_arr[:, :, 0] = 235.0 - shadow_blur * 14.0
    bg_arr[:, :, 1] = 231.0 - shadow_blur * 13.0
    bg_arr[:, :, 2] = 226.0 - shadow_blur * 16.0
    canvas = Image.fromarray(np.clip(bg_arr, 0, 255).astype(np.uint8), mode="RGB").resize(
        (out_w, out_h), Image.Resampling.BICUBIC
    )
    draw = ImageDraw.Draw(canvas)

    font_candidates = [
        r"C:\Windows\Fonts\consolab.ttf",
        r"C:\Windows\Fonts\consola.ttf",
        r"C:\Windows\Fonts\CascadiaMono.ttf",
        r"C:\Windows\Fonts\lucon.ttf",
    ]
    font_path = next((p for p in font_candidates if Path(p).exists()), None)
    font = ImageFont.truetype(font_path, int(cell_h * 1.08)) if font_path else ImageFont.load_default()

    # Exact approved ramp: DENSE dark (@#%WM8&B) for hair/brows/eyes -> mid (xv) -> OPEN light (+=*~:-.) for skin/shirt
    ramp_dense_to_open = "@#%WM8&Bxv=+*~:-."

    for r in range(rows):
        sy = min(h - 1, int((r + 0.5) * h / rows))
        for c in range(cols):
            sx = min(w - 1, int((c + 0.5) * w / cols))
            a = float(alpha[sy, sx])
            if a < 0.16:
                continue

            lum = float(cal_lum[sy, sx])
            d = float(depth[sy, sx])
            e = float(edge_mag[sy, sx])
            nvec = normals[sy, sx]

            ndotl = max(0.0, float(np.dot(nvec, light_dir)))
            rim = pow(max(0.0, 1.0 - max(0.0, float(nvec[2]))), 2.2)

            x0 = int(c * cell_w)
            y0 = int(r * cell_h)

            if e > 0.45 and lum < 0.78:
                ang = math.atan2(float(nvec[1]), float(nvec[0]))
                sector = int(((ang + math.pi) / (2 * math.pi)) * 8 + 0.5) % 4
                ch = ["|", "/", "_", "\\"][sector]
            elif lum > 0.89:
                # Eye sclera & catchlights stay ultra-clean paper light with subtle crisp dot
                ch = "." if lum > 0.94 else ":"
            else:
                idx = int(np.clip(lum, 0.0, 0.999) * (len(ramp_dense_to_open) - 1))
                ch = ramp_dense_to_open[idx]

            # Botanical Triad ink ramp (#EBE7E2 ground):
            # - Hair/brows/pupils: Olive Green (#313607) with subtle Deep Berry glint
            # - Facial contours: Deep Berry (#9E1D6E)
            # - Skin & shirt: warm moss-olive fading cleanly toward Whitewash
            if lum < 0.30:
                t = lum / 0.30
                glint = max(0.0, ndotl - 0.65) * 1.3
                ir = 42.0 + t * 20.0 + glint * 62.0
                ig = 46.0 + t * 20.0 + glint * 10.0
                ib = 6.0 + t * 14.0 + glint * 50.0
            elif e > 0.45 and lum < 0.75:
                ir, ig, ib = 158.0, 29.0, 110.0
            elif lum > 0.89:
                ir, ig, ib = 166.0, 162.0, 150.0
            else:
                t = np.clip((lum - 0.30) / 0.70, 0.0, 1.0)
                shade = 1.0 - (0.20 * ndotl + 0.08 * d)
                shirt_shift = 10.0 if (sy / h) > 0.74 else 0.0
                ir = (76.0 + t * 76.0 + shirt_shift) * (0.88 + 0.14 * (1.0 - shade))
                ig = (80.0 + t * 72.0 + shirt_shift) * (0.88 + 0.14 * (1.0 - shade))
                ib = (42.0 + t * 88.0 + shirt_shift) * (0.88 + 0.14 * (1.0 - shade))

            # Blend with Whitewash (#EBE7E2) by alpha near bust fade edge
            cr = int(np.clip(235.0 * (1.0 - a) + ir * a, 0, 255))
            cg = int(np.clip(231.0 * (1.0 - a) + ig * a, 0, 255))
            cb = int(np.clip(226.0 * (1.0 - a) + ib * a, 0, 255))
            draw.text((x0, y0 - 1), ch, fill=(cr, cg, cb), font=font)

    return canvas


def build_og_image(ascii_img: Image.Image) -> None:
    """Generate bespoke 1200x630 Whitewash + Olive + Bougainvillea Pink OG card."""
    og = Image.new("RGB", (1200, 630), (235, 231, 226))
    sakura_path = ROOT / "public" / "scenery" / "tokyo-sakura-fhd.webp"
    if sakura_path.exists():
        bg_sakura = Image.open(sakura_path).convert("RGB").resize((1200, 630), Image.Resampling.LANCZOS)
        og = Image.blend(og, bg_sakura, 0.24)
    draw = ImageDraw.Draw(og)

    draw.rounded_rectangle([(700, 48), (1152, 582)], radius=24, fill=(235, 231, 226), outline=(49, 54, 7), width=2)
    bust_h = 492
    bust_w = int(ascii_img.width * (bust_h / ascii_img.height))
    bust_resized = ascii_img.resize((bust_w, bust_h), Image.Resampling.LANCZOS)
    og.paste(bust_resized, (700 + (452 - bust_w) // 2, 582 - bust_h - 14))

    draw.rectangle([(64, 72), (164, 78)], fill=(49, 54, 7))
    draw.rectangle([(174, 72), (232, 78)], fill=(217, 54, 156))

    def load_font(candidates: list[str], size: int):
        for p in candidates:
            if Path(p).exists():
                return ImageFont.truetype(p, size)
        return ImageFont.load_default()

    sans_bold = [r"C:\Windows\Fonts\segoeuib.ttf", r"C:\Windows\Fonts\arialbd.ttf"]
    sans_reg = [r"C:\Windows\Fonts\segoeui.ttf", r"C:\Windows\Fonts\arial.ttf"]
    mono = [r"C:\Windows\Fonts\consola.ttf", r"C:\Windows\Fonts\lucon.ttf"]

    f_title = load_font(sans_bold, 76)
    f_role = load_font(sans_bold, 24)
    f_body = load_font(sans_reg, 21)
    f_meta = load_font(mono, 17)

    draw.text((64, 136), "ABY", fill=(49, 54, 7), font=f_title)
    draw.text((64, 212), "AMANULLAH", fill=(49, 54, 7), font=f_title)
    draw.text((64, 322), "Web Developer, UI Designer, Motion Builder", fill=(158, 29, 110), font=f_role)
    draw.text((64, 370), "Politeknik Caltex Riau · Teknik Informatika", fill=(49, 54, 7), font=f_body)
    draw.text((64, 404), "3D ASCII · Tokyo Sakura ASCII · Three.js & GSAP", fill=(74, 78, 36), font=f_body)
    draw.rectangle([(64, 492), (186, 496)], fill=(217, 54, 156))
    draw.text((64, 522), "PEKANBARU  /  GITHUB.COM/BY48Y  /  ABY-PORTFOLIO", fill=(49, 54, 7), font=f_meta)

    og.save(ROOT / "public" / "og-image.jpg", format="JPEG", quality=92, optimize=True)
    print("OK og-image.jpg: (1200, 630) JPEG")


def build_project_webps() -> None:
    """Convert optional local project screenshots to WebP when paths are passed via env vars."""
    import os

    proj_dir = ROOT / "public" / "projects"
    proj_dir.mkdir(parents=True, exist_ok=True)
    env_map = [
        ("BITESAVR_SHOT_PATH", proj_dir / "bitesavr-home.webp"),
        ("PROYEKSI_SHOT_PATH", proj_dir / "proyeksi-lab.webp"),
    ]
    for env_key, dst_p in env_map:
        raw_path = os.environ.get(env_key)
        if not raw_path:
            continue
        src_p = Path(raw_path)
        if src_p.exists():
            im = Image.open(src_p).convert("RGB")
            if im.width > 1280:
                new_h = int(im.height * (1280 / im.width))
                im = im.resize((1280, new_h), Image.Resampling.LANCZOS)
            im.save(dst_p, format="WEBP", quality=86, method=6)
            print(f"OK {dst_p.name}: {im.size} ({dst_p.stat().st_size // 1024} KB)")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    if SRC_PATH.exists():
        src = Image.open(SRC_PATH).convert("RGB")
        arr = np.asarray(src, dtype=np.float32)

        bg_rows = estimate_bg_per_row(arr)
        alpha = build_clean_alpha(arr, bg_rows)
        cleaned_rgb = remove_shirt_watermark(arr)
        cleaned_rgb = decontaminate_edges(cleaned_rgb, alpha, bg_rows)

        framed_rgb, framed_alpha = crop_and_frame(cleaned_rgb, alpha)
        cal_lum, depth, edge_mag, normals_rgb = build_depth_and_normals(framed_rgb, framed_alpha)

        clean_rgba = np.dstack([np.clip(framed_rgb, 0, 255), np.clip(framed_alpha * 255, 0, 255)]).astype(np.uint8)
        Image.fromarray(clean_rgba, mode="RGBA").save(OUT_DIR / "aby-portrait-clean.png", optimize=True)

        packed = np.dstack(
            [
                np.clip(cal_lum * 255, 0, 255),
                np.clip(depth * 255, 0, 255),
                np.clip(edge_mag * 255, 0, 255),
                np.clip(framed_alpha * 255, 0, 255),
            ]
        ).astype(np.uint8)
        Image.fromarray(packed, mode="RGBA").save(OUT_DIR / "aby-portrait-data.png", optimize=True)
        Image.fromarray(normals_rgb, mode="RGB").save(OUT_DIR / "aby-portrait-normals.png", optimize=True)
    else:
        # Reuse already-verified packed maps directly (preserves exact approved ASCII bust shape)
        data_arr = np.asarray(Image.open(OUT_DIR / "aby-portrait-data.png").convert("RGBA"), dtype=np.float32) / 255.0
        normals_rgb = np.asarray(Image.open(OUT_DIR / "aby-portrait-normals.png").convert("RGB"), dtype=np.uint8)
        cal_lum = data_arr[:, :, 0]
        depth = data_arr[:, :, 1]
        edge_mag = data_arr[:, :, 2]
        framed_alpha = data_arr[:, :, 3]

    # 4. Crisp static ASCII portrait fallback (Warm Architectural Sand)
    ascii_img = render_static_ascii(cal_lum, depth, edge_mag, framed_alpha, normals_rgb)
    ascii_img.save(OUT_DIR / "aby-ascii-static.png", optimize=True)

    # 5. Generate bespoke 1200x630 Warm Architectural Sand OG image & optimized project WebPs
    build_og_image(ascii_img)
    build_project_webps()

    for p in sorted(OUT_DIR.glob("*.png")):
        im = Image.open(p)
        print(f"OK {p.name}: {im.size} {im.mode} ({p.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
