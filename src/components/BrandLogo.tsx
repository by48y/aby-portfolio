"use client";

import Image from "next/image";
import { createContext, useContext, type ReactNode } from "react";
import type { OptionalPublicAssets } from "@/lib/assetCheck";

const DEFAULT_ASSETS: OptionalPublicAssets = {
  hasLogoPng: false,
  hasRainScenery: false,
  hasBridgeScenery: false,
  hasServerScenery: false,
  hasCampusScenery: false,
};

const AssetAvailabilityContext = createContext<OptionalPublicAssets>(DEFAULT_ASSETS);

export function AssetAvailabilityProvider({
  assets,
  children,
}: {
  assets: OptionalPublicAssets;
  children: ReactNode;
}) {
  return (
    <AssetAvailabilityContext.Provider value={assets}>
      {children}
    </AssetAvailabilityContext.Provider>
  );
}

export function useAssetAvailability(): OptionalPublicAssets {
  return useContext(AssetAvailabilityContext);
}

export interface BrandLogoProps {
  hasLogoPng?: boolean;
  size?: number;
  className?: string;
  variant?: "dark" | "light";
}

export function BrandLogo({
  hasLogoPng,
  size = 28,
  className = "",
  variant = "dark",
}: BrandLogoProps) {
  const assets = useAssetAvailability();
  const shouldRenderPng = hasLogoPng ?? assets.hasLogoPng;

  if (shouldRenderPng) {
    return (
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          alt="Logo Aby Amanullah"
          className="object-contain"
          height={size}
          src="/images/aby-logo.png"
          width={size}
        />
      </span>
    );
  }

  const isLightOnDark = variant === "light";
  const frameBg = isLightOnDark ? "#252A08" : "#F7F4EF";
  const strokeColor = isLightOnDark ? "#F7F4EF" : "#252A08";
  const borderColor = isLightOnDark ? "rgba(247,244,239,0.28)" : "rgba(37,42,8,0.26)";

  return (
    <svg
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      fill="none"
      height={size}
      viewBox="0 0 36 36"
      width={size}
    >
      {/* Architectural seal frame */}
      <rect
        fill={frameBg}
        height="32"
        rx="8"
        stroke={borderColor}
        strokeWidth="1.4"
        width="32"
        x="2"
        y="2"
      />
      {/* Interlocking geometric ABY monogram */}
      <path
        d="M8.5 24.5L13 11.5L17.5 24.5M10.2 20.4H15.8"
        stroke={strokeColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M19.8 11.5V24.5M19.8 11.5H23.2C24.7 11.5 25.8 12.4 25.8 13.8C25.8 15.1 24.8 15.9 23.3 16.1H19.8M19.8 16.1H23.6C25.2 16.1 26.4 17.1 26.4 18.7C26.4 20.3 25.2 21.4 23.6 21.4H19.8"
        stroke={strokeColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.85"
      />
      {/* Subtle Y branch integrated on right baseline */}
      <path
        d="M25.2 24.5L27.8 21.2M27.8 21.2L26.2 18.5M27.8 21.2L29.4 18.5"
        opacity="0.88"
        stroke={strokeColor}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
      {/* Restrained Sakura Crimson hanko stamp dot */}
      <circle cx="28" cy="8.5" fill="#B33E64" r="2.6" />
    </svg>
  );
}
