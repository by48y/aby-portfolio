"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Calculator,
  CheckCircle2,
  Grid2X2,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TactilePress } from "@/components/MotionPrimitives";
import {
  DepthCard3D,
  FloatingSakuraDepthField,
  GlobalScrollBeam,
  KineticPageHeader,
  VelocityScrollRail,
} from "@/components/ScrollChoreography";

const MAINAN_RAIL_A = [
  "CSIRT PACKET SHIELD",
  "MATRIX DOT-PRODUCT",
  "ASCII GLYPH MEMORY",
  "60 FPS · ZERO LAG",
];

const MAINAN_RAIL_B = [
  "UKM CSIRT PCR",
  "PROYEKSI · ALJABAR MATRIKS",
  "WEBGL2 · 3D ASCII SHADER",
  "KEYBOARD & TOUCH READY",
];

type GameTabId = "csirt" | "matrix" | "memory";

/* ============================================================================
 * GAME 1: CSIRT PACKET SHIELD
 * ========================================================================== */
type PacketLabel = "HTTPS" | "SSH" | "DNS" | "SQLi" | "XSS" | "DDoS";

interface NetworkPacket {
  id: number;
  lane: 0 | 1 | 2;
  label: PacketLabel;
  isThreat: boolean;
  progress: number; // 0 to 100
}

interface CsirtGameState {
  status: "idle" | "running" | "paused" | "gameover";
  packets: NetworkPacket[];
  score: number;
  streak: number;
  lives: number;
  feedback: string;
  nextId: number;
  tickCount: number;
}

const PACKET_TYPES: readonly { label: PacketLabel; isThreat: boolean }[] = [
  { label: "HTTPS", isThreat: false },
  { label: "SSH", isThreat: false },
  { label: "DNS", isThreat: false },
  { label: "SQLi", isThreat: true },
  { label: "XSS", isThreat: true },
  { label: "DDoS", isThreat: true },
];

const INITIAL_CSIRT_STATE: CsirtGameState = {
  status: "idle",
  packets: [],
  score: 0,
  streak: 0,
  lives: 3,
  feedback:
    "Biarkan HTTPS/SSH/DNS lolos ke PCR-NODE. Karantina SQLi, XSS, dan DDoS dengan klik jalur atau tombol 1, 2, 3.",
  nextId: 1,
  tickCount: 0,
};

function CsirtPacketShieldGame({ isActive }: { isActive: boolean }) {
  const [game, setGame] = useState<CsirtGameState>(INITIAL_CSIRT_STATE);

  const resetGame = useCallback(() => {
    setGame({
      ...INITIAL_CSIRT_STATE,
      feedback:
        "Siap siaga. Tekan Mulai lalu karantina ancaman (SQLi/XSS/DDoS) pada Jalur 1–3.",
    });
  }, []);

  const startGame = useCallback(() => {
    setGame((prev) => {
      const fresh = prev.status === "gameover" || prev.status === "idle";
      const basePackets = fresh ? [] : prev.packets;
      const seedNeeded = basePackets.length === 0;
      const nextId = fresh ? 1 : prev.nextId;

      return {
        status: "running",
        packets: seedNeeded
          ? [{ id: nextId, lane: 1, label: "SQLi", isThreat: true, progress: 14 }]
          : basePackets,
        score: fresh ? 0 : prev.score,
        streak: fresh ? 0 : prev.streak,
        lives: fresh ? 3 : prev.lives,
        feedback:
          "Pantau lalu lintas menuju PCR-NODE — klik atau tekan 1 / 2 / 3 untuk karantina.",
        nextId: seedNeeded ? nextId + 1 : nextId,
        tickCount: fresh ? 0 : prev.tickCount,
      };
    });
  }, []);

  const quarantineLane = useCallback((laneIndex: 0 | 1 | 2) => {
    setGame((prev) => {
      if (prev.status !== "running") return prev;

      const lanePackets = prev.packets
        .filter((p) => p.lane === laneIndex)
        .sort((a, b) => b.progress - a.progress);

      if (lanePackets.length === 0) {
        return {
          ...prev,
          feedback: `Jalur ${laneIndex + 1} kosong.`,
        };
      }

      const target = lanePackets[0];
      const remaining = prev.packets.filter((p) => p.id !== target.id);

      if (target.isThreat) {
        return {
          ...prev,
          packets: remaining,
          score: prev.score + 10,
          streak: prev.streak + 1,
          feedback: `Karantina tepat: ${target.label} di Jalur ${laneIndex + 1} berhasil ditahan (+10).`,
        };
      }

      const nextLives = Math.max(0, prev.lives - 1);
      return {
        ...prev,
        packets: remaining,
        streak: 0,
        lives: nextLives,
        status: nextLives === 0 ? "gameover" : prev.status,
        feedback: `Salah karantina: ${target.label} adalah trafik sah (-1 integritas).`,
      };
    });
  }, []);

  // Pure simulation tick
  useEffect(() => {
    if (!isActive || game.status !== "running") return;

    const timer = window.setInterval(() => {
      setGame((prev) => {
        if (prev.status !== "running") return prev;

        const nextTick = prev.tickCount + 1;
        let escapedGood = 0;
        const escapedThreats: PacketLabel[] = [];

        const moved = prev.packets
          .map((p) => ({ ...p, progress: p.progress + 5.2 }))
          .filter((p) => {
            if (p.progress >= 100) {
              if (p.isThreat) {
                escapedThreats.push(p.label);
              } else {
                escapedGood += 1;
              }
              return false;
            }
            return true;
          });

        let nextId = prev.nextId;
        if (nextTick % 9 === 0 && moved.length < 6) {
          const tpl = PACKET_TYPES[Math.floor(Math.random() * PACKET_TYPES.length)];
          const lane = Math.floor(Math.random() * 3) as 0 | 1 | 2;
          moved.push({
            id: nextId,
            lane,
            label: tpl.label,
            isThreat: tpl.isThreat,
            progress: 4,
          });
          nextId += 1;
        }

        const nextLives = Math.max(0, prev.lives - escapedThreats.length);
        const nextStatus = nextLives === 0 ? "gameover" : prev.status;

        return {
          status: nextStatus,
          packets: moved,
          score: prev.score + escapedGood * 5,
          streak: escapedThreats.length > 0 ? 0 : prev.streak,
          lives: nextLives,
          feedback:
            escapedThreats.length > 0
              ? `Ancaman ${escapedThreats[0]} menembus PCR-NODE (-${escapedThreats.length} integritas)!`
              : prev.feedback,
          nextId,
          tickCount: nextTick,
        };
      });
    }, 160);

    return () => window.clearInterval(timer);
  }, [isActive, game.status]);

  // Keyboard shortcuts 1, 2, 3
  useEffect(() => {
    if (!isActive) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === "1") quarantineLane(0);
      else if (e.key === "2") quarantineLane(1);
      else if (e.key === "3") quarantineLane(2);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive, quarantineLane]);

  return (
    <div className="surface-paper p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div className="min-w-0">
          <p className="font-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-berry)]">
            Terinspirasi UKM CSIRT PCR
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--bg-olive)]">
            CSIRT Packet Shield
          </h2>
          <p className="mt-1 max-w-[60ch] text-sm text-[var(--ink-secondary)]">
            Saring paket jaringan sebelum mencapai node kampus. Loloskan trafik aman (
            <span className="font-code font-semibold text-[var(--bg-olive)]">HTTPS, SSH, DNS</span>
            ) dan karantina serangan (
            <span className="font-code font-semibold text-[var(--accent-berry)]">
              SQLi, XSS, DDoS
            </span>
            ).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {game.status === "running" ? (
            <button
              className="btn-secondary !min-h-[42px] !px-4"
              onClick={() => setGame((prev) => ({ ...prev, status: "paused" }))}
              type="button"
            >
              <Pause aria-hidden="true" className="h-4 w-4" />
              <span>Jeda</span>
            </button>
          ) : (
            <button
              className="btn-primary !min-h-[42px] !px-5"
              onClick={startGame}
              type="button"
            >
              <Play aria-hidden="true" className="h-4 w-4" />
              <span>
                {game.status === "paused"
                  ? "Lanjut"
                  : game.status === "gameover"
                    ? "Main Lagi"
                    : "Mulai"}
              </span>
            </button>
          )}
          <button
            className="btn-secondary !min-h-[42px] !px-4"
            onClick={resetGame}
            type="button"
          >
            <RotateCcw aria-hidden="true" className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Telemetry HUD */}
      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 sm:px-3.5">
          <p className="font-code truncate text-[10px] font-semibold text-[var(--ink-muted)] sm:text-[11px]">
            SKOR
          </p>
          <p className="font-code mt-0.5 text-lg font-bold text-[var(--bg-olive)] sm:text-xl">
            {game.score}
          </p>
        </div>
        <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 sm:px-3.5">
          <p className="font-code truncate text-[10px] font-semibold text-[var(--ink-muted)] sm:text-[11px]">
            STREAK
          </p>
          <p className="font-code mt-0.5 text-lg font-bold text-[var(--bg-olive-mid)] sm:text-xl">
            {game.streak}x
          </p>
        </div>
        <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 sm:px-3.5">
          <p className="font-code truncate text-[10px] font-semibold text-[var(--ink-muted)] sm:text-[11px]">
            INTEGRITAS
          </p>
          <p
            aria-label={`Sisa nyawa integritas ${game.lives} dari 3`}
            className="font-code mt-0.5 text-lg font-bold text-[var(--accent-berry)] sm:text-xl"
          >
            {game.lives} / 3
          </p>
        </div>
      </div>

      {/* Status feedback */}
      <p
        aria-live="polite"
        className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-stone)] px-4 py-2.5 text-xs font-medium text-[var(--ink-primary)] sm:text-sm"
      >
        {game.status === "gameover"
          ? `Integritas PCR-NODE habis! Skor akhir kamu: ${game.score}. Tekan Main Lagi atau Reset.`
          : game.feedback}
      </p>

      {/* 3-Lane Network Arena */}
      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
        {([0, 1, 2] as const).map((laneIdx) => {
          const lanePackets = game.packets.filter((p) => p.lane === laneIdx);
          return (
            <div
              key={laneIdx}
              className="flex min-w-0 flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-olive-deep)] p-2 text-[var(--bg-paper)] sm:p-3.5"
            >
              <div className="flex items-center justify-between gap-1 border-b border-[var(--border-on-dark)] pb-2">
                <span className="font-code truncate text-[10px] font-semibold text-[var(--ink-on-dark-muted)] sm:text-[11px]">
                  JALUR {laneIdx + 1}
                </span>
                <span className="font-code hidden rounded bg-white/10 px-1.5 py-0.5 text-[10px] sm:inline-block">
                  Key {laneIdx + 1}
                </span>
              </div>

              <div className="relative my-2 h-[210px] w-full overflow-hidden rounded-xl border border-[var(--border-on-dark)] bg-black/20 sm:my-2.5 sm:h-[220px]">
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-center border-t border-[var(--border-on-dark)] bg-[var(--bg-olive)] py-1">
                  <span className="font-code text-[9px] font-semibold tracking-wider text-[var(--bg-paper)] sm:text-[10px]">
                    PCR-NODE
                  </span>
                </div>

                {lanePackets.map((pkt) => (
                  <button
                    key={pkt.id}
                    aria-label={`Karantina paket ${pkt.label} di jalur ${laneIdx + 1}`}
                    className={`font-code absolute left-1 right-1 flex items-center justify-center gap-1 rounded-lg border px-1 py-1.5 text-[11px] font-bold shadow-sm transition-transform active:scale-95 sm:left-1.5 sm:right-1.5 sm:px-1.5 sm:text-xs ${
                      pkt.isThreat
                        ? "border-[#e6dce0] bg-[var(--accent-pink)] text-[var(--bg-paper)]"
                        : "border-[var(--border-on-dark)] bg-[var(--bg-paper)] text-[var(--bg-olive)]"
                    }`}
                    onClick={() => quarantineLane(laneIdx)}
                    style={{ top: `${Math.min(76, pkt.progress * 0.78)}%` }}
                    type="button"
                  >
                    {pkt.isThreat ? (
                      <ShieldAlert aria-hidden="true" className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                    ) : (
                      <ShieldCheck aria-hidden="true" className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                    )}
                    <span className="truncate">{pkt.label}</span>
                  </button>
                ))}
              </div>

              <button
                className="btn-dark-ghost !min-h-[40px] w-full !px-1.5 !text-[11px] sm:!text-xs"
                disabled={game.status !== "running"}
                onClick={() => quarantineLane(laneIdx)}
                type="button"
              >
                <span className="truncate">Karantina {laneIdx + 1}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * GAME 2: MATRIX DOT-PRODUCT DASH
 * ========================================================================== */
interface FilmCandidate {
  title: string;
  vector: readonly [number, number, number];
}

interface MatrixRound {
  id: number;
  preference: readonly [number, number, number];
  candidates: readonly FilmCandidate[];
}

const INITIAL_MATRIX_ROUND: MatrixRound = {
  id: 1,
  preference: [4, 2, 5],
  candidates: [
    { title: "Arsip Senja Kyoto", vector: [3, 5, 4] },
    { title: "Protokol Pekanbaru", vector: [5, 1, 5] },
    { title: "Harmoni Grid", vector: [2, 4, 3] },
  ],
};

const MATRIX_TITLES = [
  "Kinetik Studio",
  "Sinyal Hujan",
  "Vektor Aksara",
  "Rute Biner",
  "Lensa Botanik",
  "Simpul Data",
  "Sketsa Shoji",
  "Katalog Malam",
  "Jejak Piksel",
];

function computeDot(
  a: readonly [number, number, number],
  b: readonly [number, number, number],
): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function createMatrixRound(roundNumber: number): MatrixRound {
  const randVal = () => Math.floor(Math.random() * 5) + 1;
  const preference: [number, number, number] = [randVal(), randVal(), randVal()];
  const offset = (roundNumber * 3) % MATRIX_TITLES.length;

  let candidates: FilmCandidate[] = [];
  for (let attempt = 0; attempt < 15; attempt++) {
    const built: FilmCandidate[] = [0, 1, 2].map((idx) => ({
      title: MATRIX_TITLES[(offset + idx) % MATRIX_TITLES.length],
      vector: [randVal(), randVal(), randVal()],
    }));
    const totals = built.map((c) => computeDot(preference, c.vector));
    const maxVal = Math.max(...totals);
    if (totals.filter((t) => t === maxVal).length === 1) {
      candidates = built;
      break;
    }
  }

  if (candidates.length === 0) {
    candidates = [
      { title: MATRIX_TITLES[offset], vector: [5, 4, 4] },
      { title: MATRIX_TITLES[(offset + 1) % MATRIX_TITLES.length], vector: [2, 2, 3] },
      { title: MATRIX_TITLES[(offset + 2) % MATRIX_TITLES.length], vector: [1, 3, 2] },
    ];
  }

  return {
    id: roundNumber,
    preference,
    candidates,
  };
}

function MatrixDotProductDashGame() {
  const [roundNum, setRoundNum] = useState(1);
  const [round, setRound] = useState<MatrixRound>(INITIAL_MATRIX_ROUND);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const totals = useMemo(
    () => round.candidates.map((c) => computeDot(round.preference, c.vector)),
    [round],
  );
  const maxTotal = useMemo(() => Math.max(...totals), [totals]);
  const winningIndex = useMemo(() => totals.indexOf(maxTotal), [totals, maxTotal]);

  const handlePick = (idx: number) => {
    if (selectedIndex !== null) return;
    setSelectedIndex(idx);
    if (idx === winningIndex) {
      setScore((s) => s + 10);
    }
  };

  const handleNextRound = () => {
    const next = roundNum + 1;
    setRoundNum(next);
    setRound(createMatrixRound(next));
    setSelectedIndex(null);
  };

  const handleReset = () => {
    setRoundNum(1);
    setRound(INITIAL_MATRIX_ROUND);
    setSelectedIndex(null);
    setScore(0);
  };

  return (
    <div className="surface-paper p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div className="min-w-0">
          <p className="font-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-berry)]">
            Terinspirasi Proyeksi · Aljabar Matriks
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--bg-olive)]">
            Matrix Dot-Product Dash
          </h2>
          <p className="mt-1 max-w-[60ch] text-sm text-[var(--ink-secondary)]">
            Hitung dot product antara vektor preferensi penonton dan 3 vektor film [Aksi, Visual,
            Cerita], lalu pilih film dengan skor rekomendasi tertinggi.
          </p>
        </div>

        <button
          className="btn-secondary !min-h-[42px] !px-4"
          onClick={handleReset}
          type="button"
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Stats */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="tag-chip font-code">Ronde {roundNum}</span>
          <span className="tag-chip font-code">Skor: {score}</span>
        </div>

        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-olive-deep)] px-4 py-2 text-[var(--bg-paper)]">
          <span className="font-code mr-2 text-xs text-[var(--ink-on-dark-muted)]">
            Preferensi P =
          </span>
          <span className="font-code text-sm font-bold">
            [{round.preference[0]}, {round.preference[1]}, {round.preference[2]}]
          </span>
        </div>
      </div>

      {/* Candidate cards */}
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {round.candidates.map((cand, idx) => {
          const isPicked = selectedIndex === idx;
          const isWinner = idx === winningIndex;
          const total = totals[idx];
          const p = round.preference;
          const v = cand.vector;

          let cardTone =
            "border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--bg-olive)]";
          if (selectedIndex !== null) {
            if (isWinner) {
              cardTone = "border-[var(--bg-olive)] bg-[var(--bg-paper)] ring-2 ring-[var(--bg-olive)]";
            } else if (isPicked) {
              cardTone = "border-[var(--accent-berry)] bg-[var(--accent-blush)]";
            } else {
              cardTone = "border-[var(--border-subtle)] bg-[var(--bg-canvas)] opacity-80";
            }
          }

          return (
            <button
              key={`${round.id}-${cand.title}`}
              className={`min-w-0 rounded-2xl border p-5 text-left transition-all ${cardTone}`}
              disabled={selectedIndex !== null}
              onClick={() => handlePick(idx)}
              type="button"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-code text-xs font-semibold text-[var(--bg-olive-mid)]">
                  KANDIDAT {idx + 1}
                </span>
                {selectedIndex !== null && isWinner ? (
                  <span className="font-code inline-flex items-center gap-1 rounded-full bg-[var(--bg-olive)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--bg-paper)]">
                    <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
                    Tertinggi
                  </span>
                ) : null}
              </div>

              <h3 className="font-display mt-2 text-lg font-bold text-[var(--bg-olive)]">
                {cand.title}
              </h3>

              <p className="font-code mt-2 rounded-xl bg-[var(--bg-stone)] px-3 py-2 text-sm font-semibold text-[var(--bg-olive)]">
                F = [{v[0]}, {v[1]}, {v[2]}]
              </p>

              <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                {selectedIndex !== null ? (
                  <div className="font-code space-y-1 text-xs text-[var(--ink-secondary)]">
                    <p>
                      ({p[0]}×{v[0]}) + ({p[1]}×{v[1]}) + ({p[2]}×{v[2]})
                    </p>
                    <p>
                      = {p[0] * v[0]} + {p[1] * v[1]} + {p[2] * v[2]} ={" "}
                      <strong className="text-sm text-[var(--bg-olive)]">{total}</strong>
                    </p>
                  </div>
                ) : (
                  <p className="font-code text-xs text-[var(--ink-muted)]">
                    Klik untuk memilih dot product tertinggi
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {selectedIndex !== null ? (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-stone)] px-5 py-3.5">
          <p className="text-sm font-semibold text-[var(--bg-olive)]">
            {selectedIndex === winningIndex
              ? `Tepat! ${round.candidates[winningIndex].title} unggul dengan dot product ${maxTotal} (+10).`
              : `Kurang tepat — ${round.candidates[winningIndex].title} memiliki skor tertinggi (${maxTotal}).`}
          </p>
          <button
            className="btn-primary !min-h-[42px] !px-5"
            onClick={handleNextRound}
            type="button"
          >
            Ronde Berikutnya
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* ============================================================================
 * GAME 3: ASCII GLYPH MEMORY
 * ========================================================================== */
const SHADER_GLYPHS = ["@", "#", "*", "~", "</>", "Δ", "π", "✦"] as const;
const MEMORY_BEST_STORAGE_KEY = "aby-ascii-memory-best";

interface MemoryCard {
  uid: number;
  glyph: string;
  matched: boolean;
}

function createInitialDeck(): MemoryCard[] {
  // Deterministic non-adjacent layout for hydration safety
  const pattern = [
    "@", "#", "*", "~",
    "</>", "Δ", "π", "✦",
    "π", "✦", "</>", "Δ",
    "~", "*", "#", "@",
  ];
  return pattern.map((glyph, idx) => ({
    uid: idx,
    glyph,
    matched: false,
  }));
}

function createShuffledDeck(): MemoryCard[] {
  const items = [...SHADER_GLYPHS, ...SHADER_GLYPHS];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
  return items.map((glyph, idx) => ({
    uid: idx,
    glyph,
    matched: false,
  }));
}

function AsciiGlyphMemoryGame({ isActive }: { isActive: boolean }) {
  const [cards, setCards] = useState<MemoryCard[]>(() => createInitialDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerStarted, setTimerStarted] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [bestMoves, setBestMoves] = useState<number | null>(null);

  const mismatchTimeoutRef = useRef<number | null>(null);

  const matchedCount = useMemo(
    () => cards.filter((c) => c.matched).length,
    [cards],
  );
  const isCompleted = matchedCount === cards.length && cards.length > 0;

  useEffect(() => {
    setCards(createShuffledDeck());
    try {
      const saved = window.localStorage.getItem(MEMORY_BEST_STORAGE_KEY);
      if (saved) {
        const parsed = Number(saved);
        if (Number.isFinite(parsed) && parsed > 0) {
          setBestMoves(parsed);
        }
      }
    } catch {
      // Ignore storage access restriction
    }
    return () => {
      if (mismatchTimeoutRef.current !== null) {
        window.clearTimeout(mismatchTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isActive || !timerStarted || isCompleted) return;
    const id = window.setInterval(() => {
      setElapsedSec((t) => t + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isActive, timerStarted, isCompleted]);

  const recordCompletion = useCallback(
    (finalMoves: number) => {
      const nextBest = bestMoves === null ? finalMoves : Math.min(bestMoves, finalMoves);
      setBestMoves(nextBest);
      try {
        window.localStorage.setItem(MEMORY_BEST_STORAGE_KEY, String(nextBest));
      } catch {
        // Ignore storage write error
      }
    },
    [bestMoves],
  );

  const handleReset = () => {
    if (mismatchTimeoutRef.current !== null) {
      window.clearTimeout(mismatchTimeoutRef.current);
      mismatchTimeoutRef.current = null;
    }
    setCards(createShuffledDeck());
    setFlippedIndices([]);
    setMoves(0);
    setElapsedSec(0);
    setTimerStarted(false);
    setIsLocked(false);
  };

  const handleCardFlip = (idx: number) => {
    if (isLocked || isCompleted) return;
    if (flippedIndices.includes(idx) || cards[idx]?.matched) return;

    if (!timerStarted) {
      setTimerStarted(true);
    }

    const nextFlipped = [...flippedIndices, idx];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [firstIdx, secondIdx] = nextFlipped;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      if (firstCard && secondCard && firstCard.glyph === secondCard.glyph) {
        const nextCards = cards.map((card, cIdx) =>
          cIdx === firstIdx || cIdx === secondIdx ? { ...card, matched: true } : card,
        );
        setCards(nextCards);
        setFlippedIndices([]);
        if (nextCards.every((c) => c.matched)) {
          recordCompletion(nextMoves);
        }
      } else {
        setIsLocked(true);
        mismatchTimeoutRef.current = window.setTimeout(() => {
          setFlippedIndices([]);
          setIsLocked(false);
          mismatchTimeoutRef.current = null;
        }, 550);
      }
    }
  };

  return (
    <div className="surface-paper p-5 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div className="min-w-0">
          <p className="font-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-berry)]">
            Terinspirasi WebGL2 3D ASCII Shader
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--bg-olive)]">
            ASCII Glyph Memory
          </h2>
          <p className="mt-1 max-w-[60ch] text-sm text-[var(--ink-secondary)]">
            Cocokkan 8 pasang glif shader ASCII dalam matriks 4×4 dengan jumlah langkah sesedikit
            mungkin.
          </p>
        </div>

        <button
          className="btn-secondary !min-h-[42px] !px-4"
          onClick={handleReset}
          type="button"
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Telemetry */}
      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 sm:px-3.5">
          <p className="font-code truncate text-[10px] font-semibold text-[var(--ink-muted)] sm:text-[11px]">
            LANGKAH
          </p>
          <p className="font-code mt-0.5 text-lg font-bold text-[var(--bg-olive)] sm:text-xl">
            {moves}
          </p>
        </div>
        <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 sm:px-3.5">
          <p className="font-code truncate text-[10px] font-semibold text-[var(--ink-muted)] sm:text-[11px]">
            WAKTU
          </p>
          <p className="font-code mt-0.5 text-lg font-bold text-[var(--bg-olive-mid)] sm:text-xl">
            {elapsedSec}d
          </p>
        </div>
        <div className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2.5 sm:px-3.5">
          <p className="font-code truncate text-[10px] font-semibold text-[var(--ink-muted)] sm:text-[11px]">
            REKOR TERBAIK
          </p>
          <p className="font-code mt-0.5 text-lg font-bold text-[var(--accent-berry)] sm:text-xl">
            {bestMoves !== null ? `${bestMoves}` : "—"}
          </p>
        </div>
      </div>

      {isCompleted ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--bg-olive)] bg-[var(--bg-olive-deep)] px-5 py-3.5 text-[var(--bg-paper)]">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <Trophy aria-hidden="true" className="h-4 w-4 text-[var(--accent-pink)]" />
            <span>
              Semua 8 pasang glif cocok dalam {moves} langkah ({elapsedSec} detik)!
            </span>
          </p>
          <button
            className="btn-dark-ghost !min-h-[38px] !px-4"
            onClick={handleReset}
            type="button"
          >
            Acak Ulang
          </button>
        </div>
      ) : null}

      {/* 4x4 Grid */}
      <div className="mx-auto mt-6 grid max-w-[440px] grid-cols-4 gap-2 sm:gap-3">
        {cards.map((card, idx) => {
          const isRevealed = card.matched || flippedIndices.includes(idx);
          return (
            <button
              key={card.uid}
              aria-label={
                isRevealed
                  ? `Kartu ${idx + 1}, glif ${card.glyph}${card.matched ? ", cocok" : ""}`
                  : `Kartu ${idx + 1}, tertutup`
              }
              aria-pressed={isRevealed}
              className={`font-code flex aspect-square items-center justify-center rounded-2xl border text-lg font-bold transition-all sm:text-2xl ${
                card.matched
                  ? "border-[var(--bg-olive)] bg-[var(--bg-olive)] text-[var(--bg-paper)]"
                  : isRevealed
                    ? "border-[var(--accent-pink)] bg-[var(--bg-paper)] text-[var(--bg-olive)]"
                    : "border-[var(--border-strong)] bg-[var(--bg-stone)] text-[var(--ink-muted)] hover:border-[var(--bg-olive)] hover:bg-[var(--bg-paper)]"
              }`}
              disabled={card.matched}
              onClick={() => handleCardFlip(idx)}
              type="button"
            >
              {isRevealed ? card.glyph : "?"}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * MAIN PAGE EXPERIENCE
 * ========================================================================== */
const GAME_TABS: readonly {
  id: GameTabId;
  label: string;
  tag: string;
  icon: typeof Activity;
}[] = [
  { id: "csirt", label: "CSIRT Packet Shield", tag: "Keamanan", icon: Activity },
  { id: "matrix", label: "Matrix Dot-Product", tag: "Aljabar", icon: Calculator },
  { id: "memory", label: "ASCII Glyph Memory", tag: "Shader", icon: Grid2X2 },
];

export function MainanExperience() {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<GameTabId>("csirt");

  return (
    <div className="relative bg-[var(--bg-canvas)] pb-20 pt-24 sm:pt-28">
      <GlobalScrollBeam />
      <FloatingSakuraDepthField />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-8">
        <KineticPageHeader
          eyebrow="PLAYGROUND INTERAKTIF · 3 MINI-GAME"
          subtitle="Keamanan siber, aljabar matriks, dan memori glif ASCII."
          tags={["CSIRT Shield", "Matrix Dot", "ASCII Memory"]}
          wordBottom="MINI-GAME"
          wordTop="MAINAN &"
        />

        {/* Tab Switcher */}
        <nav
          aria-label="Pilih mini-game"
          className="mt-8 grid gap-3 sm:grid-cols-3"
          role="tablist"
        >
          {GAME_TABS.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <DepthCard3D
                key={tab.id}
                className="rounded-2xl"
                dark={selected}
              >
                <TactilePress className="w-full">
                  <button
                    aria-selected={selected}
                    className={`flex min-w-0 w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                      selected
                        ? "border-[var(--bg-olive)] bg-[var(--bg-olive)] text-[var(--bg-paper)]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-paper)] text-[var(--ink-primary)] hover:border-[var(--bg-olive)]"
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                    role="tab"
                    type="button"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                      <span className="truncate text-sm font-bold">{tab.label}</span>
                    </span>
                    <span
                      className={`font-code shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        selected
                          ? "bg-white/15 text-[var(--bg-paper)]"
                          : "bg-[var(--bg-stone)] text-[var(--bg-olive-mid)]"
                      }`}
                    >
                      {tab.tag}
                    </span>
                  </button>
                </TactilePress>
              </DepthCard3D>
            );
          })}
        </nav>

        {/* Active Game Stage with spring crossfade */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
              initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.99 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <DepthCard3D className="rounded-[24px]">
                {activeTab === "csirt" ? <CsirtPacketShieldGame isActive /> : null}
                {activeTab === "matrix" ? <MatrixDotProductDashGame /> : null}
                {activeTab === "memory" ? <AsciiGlyphMemoryGame isActive /> : null}
              </DepthCard3D>
            </motion.div>
          </AnimatePresence>
        </div>

        <VelocityScrollRail
          className="mt-12 rounded-2xl border"
          rowA={MAINAN_RAIL_A}
          rowB={MAINAN_RAIL_B}
        />

        {/* Bottom navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
          <TactilePress>
            <Link className="btn-secondary" href="/karya">
              Lihat Proyek Nyata
            </Link>
          </TactilePress>
          <TactilePress>
            <Link className="btn-primary" href="/tentang">
              Baca Story Tentang Aby
            </Link>
          </TactilePress>
        </div>
      </div>
    </div>
  );
}
