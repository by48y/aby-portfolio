import type { ReactNode } from "react";

interface TechIconProps {
  name: string;
  className?: string;
}

function SvgBox({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      fill="none"
      height="16"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
      width="16"
    >
      {children}
    </svg>
  );
}

export function TechIcon({ name, className = "h-3.5 w-3.5" }: TechIconProps) {
  const key = name.trim().toLowerCase();

  if (key.includes("typescript")) {
    return (
      <SvgBox className={className}>
        <rect height="12" rx="2.5" width="12" x="2" y="2" />
        <path d="M4.5 6.5h4M6.5 6.5v5" />
        <path d="M11.6 7.1c-.4-.4-1-.6-1.6-.4-.6.2-.9.8-.7 1.3.2.5.8.7 1.4.9.7.2 1.2.6 1.1 1.4-.1.8-.8 1.2-1.6 1.2-.6 0-1.1-.2-1.5-.6" />
      </SvgBox>
    );
  }

  if (key.includes("javascript")) {
    return (
      <SvgBox className={className}>
        <rect height="12" rx="2.5" width="12" x="2" y="2" />
        <path d="M7.2 6.5v3.8c0 .8-.5 1.3-1.2 1.3-.5 0-.9-.2-1.2-.6" />
        <path d="M11.8 7.1c-.4-.4-1-.6-1.5-.4-.6.2-.8.7-.6 1.2.2.5.8.7 1.4.9.7.2 1.1.6 1 1.4-.1.8-.8 1.2-1.5 1.2-.6 0-1-.2-1.4-.6" />
      </SvgBox>
    );
  }

  if (key.includes("python")) {
    return (
      <SvgBox className={className}>
        <path d="M8 2c-2.2 0-2.5 1-2.5 2.2V6h5V4.8c0-.9-.3-2.8-2.5-2.8Z" />
        <path d="M5.5 5.2H4c-1.1 0-2 .9-2 2.2v1.6c0 1.2.9 2 2 2h1.5V9.2c0-1.2.9-2.1 2.1-2.1h2.9c1 0 1.8-.8 1.8-1.9V4.8" />
        <path d="M8 14c2.2 0 2.5-1 2.5-2.2V10h-5v1.2c0 .9.3 2.8 2.5 2.8Z" />
        <circle cx="6.7" cy="4" fill="currentColor" r="0.6" stroke="none" />
        <circle cx="9.3" cy="12" fill="currentColor" r="0.6" stroke="none" />
      </SvgBox>
    );
  }

  if (key.includes("php")) {
    return (
      <SvgBox className={className}>
        <ellipse cx="8" cy="8" rx="6.5" ry="4" />
        <path d="M4.2 9.8V6.2h1.3c.7 0 1.1.4 1.1 1s-.4 1-1.1 1H4.2" />
        <path d="M8 6.2v3.6M8 8h1.8M9.8 6.2v3.6" />
        <path d="M11.6 9.8V6.2h1.2c.6 0 1 .4 1 1s-.4 1-1 1h-1.2" />
      </SvgBox>
    );
  }

  if (key === "java" || key.startsWith("java ")) {
    return (
      <SvgBox className={className}>
        <path d="M4.2 7.2h6.4v2.6a3.2 3.2 0 0 1-6.4 0V7.2Z" />
        <path d="M10.6 7.8h1.1a1.3 1.3 0 0 1 0 2.6h-1.1" />
        <path d="M3.5 13.5h8.2" />
        <path d="M6.2 5c-.5-.7.5-1.4 0-2.2M8.8 5c-.5-.7.5-1.4 0-2.2" />
      </SvgBox>
    );
  }

  if (key.includes("c++")) {
    return (
      <SvgBox className={className}>
        <path d="M6.5 5.4a3.2 3.2 0 1 0 0 5.2" />
        <path d="M8.5 8h2.6M9.8 6.7v2.6M12.2 8h2.6M13.5 6.7v2.6" />
      </SvgBox>
    );
  }

  if (key.includes("sql") || key.includes("star schema") || key.includes("etl")) {
    return (
      <SvgBox className={className}>
        <ellipse cx="8" cy="4.2" rx="4.8" ry="1.8" />
        <path d="M3.2 4.2v3.6c0 1 2.1 1.8 4.8 1.8s4.8-.8 4.8-1.8V4.2" />
        <path d="M3.2 7.8v3.6c0 1 2.1 1.8 4.8 1.8s4.8-.8 4.8-1.8V7.8" />
      </SvgBox>
    );
  }

  if (key.includes("html") || key.includes("css")) {
    return (
      <SvgBox className={className}>
        <path d="M2.8 2.8h10.4l-.9 8.9-4.3 1.5-4.3-1.5-.9-8.9Z" />
        <path d="M5.5 6.2h5l-.3 2.7-2.2.8-2.2-.8-.1-1" />
      </SvgBox>
    );
  }

  if (key.includes("next.js")) {
    return (
      <SvgBox className={className}>
        <circle cx="8" cy="8" r="6" />
        <path d="M5.8 10.6V5.4l5.2 6.8" />
        <path d="M10.2 5.4v3.4" />
      </SvgBox>
    );
  }

  if (key.includes("react")) {
    return (
      <SvgBox className={className}>
        <circle cx="8" cy="8" fill="currentColor" r="1.2" stroke="none" />
        <ellipse cx="8" cy="8" rx="6" ry="2.4" />
        <ellipse cx="8" cy="8" rx="6" ry="2.4" transform="rotate(60 8 8)" />
        <ellipse cx="8" cy="8" rx="6" ry="2.4" transform="rotate(120 8 8)" />
      </SvgBox>
    );
  }

  if (key.includes("laravel")) {
    return (
      <SvgBox className={className}>
        <path d="M3 4.5 6 3l3 1.5v3.5l3.5 1.8v3.2L9.5 14.5 6 12.8 3 11.2V4.5Z" />
        <path d="M6 3v4.8l3.5 1.7M6 7.8 3 9.4M9.5 11.5v3" />
      </SvgBox>
    );
  }

  if (key.includes("tailwind")) {
    return (
      <SvgBox className={className}>
        <path d="M4.2 6.6c.7-1.6 1.8-2.3 3.4-2 1.2.2 1.9 1.1 2.6 1.7.7.6 1.5.7 2.4-.3-.7 1.6-1.8 2.3-3.4 2-1.2-.2-1.9-1.1-2.6-1.7-.7-.6-1.5-.7-2.4.3Z" />
        <path d="M2.6 10.8c.7-1.6 1.8-2.3 3.4-2 1.2.2 1.9 1.1 2.6 1.7.7.6 1.5.7 2.4-.3-.7 1.6-1.8 2.3-3.4 2-1.2-.2-1.9-1.1-2.6-1.7-.7-.6-1.5-.7-2.4.3Z" />
      </SvgBox>
    );
  }

  if (key.includes("figma")) {
    return (
      <SvgBox className={className}>
        <path d="M8 2.2H6a1.8 1.8 0 0 0 0 3.6h2V2.2Z" />
        <path d="M8 2.2h2a1.8 1.8 0 0 1 0 3.6H8V2.2Z" />
        <path d="M8 5.8H6a1.8 1.8 0 0 0 0 3.6h2V5.8Z" />
        <circle cx="9.8" cy="7.6" r="1.8" />
        <path d="M8 9.4H6a1.8 1.8 0 1 0 2 1.8V9.4Z" />
      </SvgBox>
    );
  }

  if (key.includes("gsap") || key.includes("lenis")) {
    return (
      <SvgBox className={className}>
        <path d="M2.5 11.5C4.5 11.5 5 4.5 8 4.5s3.5 7 5.5 7" />
        <circle cx="8" cy="4.5" fill="currentColor" r="1.1" stroke="none" />
      </SvgBox>
    );
  }

  if (key.includes("framer")) {
    return (
      <SvgBox className={className}>
        <path d="M4 2.5h8v3.7H8L4 2.5Z" />
        <path d="M4 6.2h4l4 3.8H4V6.2Z" />
        <path d="M4 10h4v3.5L4 10Z" />
      </SvgBox>
    );
  }

  if (key.includes("webgl") || key.includes("glsl")) {
    return (
      <SvgBox className={className}>
        <polygon points="8 2 13.5 5 13.5 11 8 14 2.5 11 2.5 5" />
        <path d="M8 2v6m0 0 5.5 3M8 8 2.5 11" />
      </SvgBox>
    );
  }

  if (key.includes("remotion")) {
    return (
      <SvgBox className={className}>
        <rect height="10" rx="2" width="12" x="2" y="3" />
        <polygon fill="currentColor" points="6.6 5.8 10.6 8 6.6 10.2" stroke="none" />
      </SvgBox>
    );
  }

  if (key.includes("arduino") || key.includes("hardware")) {
    return (
      <SvgBox className={className}>
        <rect height="7" rx="1.5" width="7" x="4.5" y="4.5" />
        <path d="M6.5 2v2.5M9.5 2v2.5M6.5 11.5V14M9.5 11.5V14M2 6.5h2.5M2 9.5h2.5M11.5 6.5H14M11.5 9.5H14" />
      </SvgBox>
    );
  }

  if (key.includes("spline")) {
    return (
      <SvgBox className={className}>
        <circle cx="8" cy="8" r="5.5" />
        <ellipse cx="8" cy="8" rx="5.5" ry="2.2" />
        <ellipse cx="8" cy="8" rx="2.2" ry="5.5" />
      </SvgBox>
    );
  }

  if (key.includes("canva")) {
    return (
      <SvgBox className={className}>
        <circle cx="8" cy="8" r="5.8" />
        <path d="M10.4 6a2.8 2.8 0 1 0 0 4" />
      </SvgBox>
    );
  }

  if (key.includes("vs code") || key.includes("vscode")) {
    return (
      <SvgBox className={className}>
        <path d="m11.5 2.4 2.2 1.1v9l-2.2 1.1-6.5-5 6.5-6.2Z" />
        <path d="m2.3 5.3 4.2 2.7-4.2 2.7" />
      </SvgBox>
    );
  }

  if (
    key.includes("data") ||
    key.includes("chart") ||
    key.includes("cosine") ||
    key.includes("matriks")
  ) {
    return (
      <SvgBox className={className}>
        <path d="M3 13V8.5M6.5 13V5M10 13V7M13.5 13V3.5" />
      </SvgBox>
    );
  }

  if (key.includes("desktop") || key.includes("web")) {
    return (
      <SvgBox className={className}>
        <rect height="8.5" rx="1.5" width="12" x="2" y="2.5" />
        <path d="M6 13.5h4M8 11v2.5" />
      </SvgBox>
    );
  }

  if (key.includes("ui/ux")) {
    return (
      <SvgBox className={className}>
        <rect height="5" rx="1" width="5" x="2.5" y="2.5" />
        <rect height="5" rx="1" width="5" x="8.5" y="2.5" />
        <rect height="5" rx="1" width="11" x="2.5" y="8.5" />
      </SvgBox>
    );
  }

  /* Clean terminal/code glyph fallback */
  return (
    <SvgBox className={className}>
      <path d="m4.5 5.5-2.3 2.5 2.3 2.5M11.5 5.5l2.3 2.5-2.3 2.5M9.2 3.8 6.8 12.2" />
    </SvgBox>
  );
}
