import { existsSync } from "node:fs";
import { join } from "node:path";

export interface OptionalPublicAssets {
  hasLogoPng: boolean;
  hasRainScenery: boolean;
  hasBridgeScenery: boolean;
}

export function getOptionalPublicAssets(): OptionalPublicAssets {
  const publicDir = join(process.cwd(), "public");
  return {
    hasLogoPng: existsSync(join(publicDir, "images", "aby-logo.png")),
    hasRainScenery: existsSync(join(publicDir, "scenery", "story-pekanbaru-rain.png")),
    hasBridgeScenery: existsSync(join(publicDir, "scenery", "story-kyoto-bridge.png")),
  };
}
