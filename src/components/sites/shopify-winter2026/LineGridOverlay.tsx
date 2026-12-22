import React from "react";

interface LineGridOverlayProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Architectural construction lines matching Shopify Editions Winter '26
 * (derived from the source Line_Grid.svg: circles r=805/425, dashed diagonals, center crosshairs).
 */
export function LineGridOverlay({
  className = "",
  tone = "light",
}: LineGridOverlayProps) {
  const strokeColor = tone === "light" ? "#F7F7EE" : "#292919";
  const opacityPrimary = tone === "light" ? 0.24 : 0.12;
  const opacitySoft = tone === "light" ? 0.12 : 0.06;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 890"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1="889.8"
          y1="890"
          x2="889.8"
          y2="0"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.7"
        />
        <line
          x1="549.8"
          y1="890"
          x2="549.8"
          y2="0"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.7"
        />
        <line
          x1="719.8"
          y1="890"
          x2="719.8"
          y2="0"
          stroke={strokeColor}
          strokeOpacity={opacitySoft}
          strokeWidth="0.6"
        />
        <line
          x1="889.83"
          y1="889.895"
          x2="1439.83"
          y2="-0.105"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.65"
          strokeDasharray="1.5 5"
        />
        <line
          x1="550"
          y1="890"
          x2="0"
          y2="0"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.65"
          strokeDasharray="1.5 5"
        />
        <line
          x1="1439.89"
          y1="890.17"
          x2="-0.105"
          y2="0.17"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.6"
        />
        <line
          x1="1440.11"
          y1="0.17"
          x2="0.105"
          y2="890.17"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.6"
        />
        <line
          x1="1440"
          y1="445.2"
          x2="0"
          y2="445.2"
          stroke={strokeColor}
          strokeOpacity={opacitySoft}
          strokeWidth="0.6"
          strokeDasharray="1.5 5"
        />
        <circle
          cx="720"
          cy="1250"
          r="805"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.7"
        />
        <circle
          cx="720"
          cy="870"
          r="425"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.7"
        />
        <circle
          cx="720"
          cy="20"
          r="425"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.7"
        />
        <circle
          cx="720"
          cy="-360"
          r="805"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.7"
        />
        <line
          x1="1440"
          y1="550.2"
          x2="890"
          y2="550.2"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.65"
        />
        <line
          x1="0"
          y1="339.8"
          x2="550"
          y2="339.8"
          stroke={strokeColor}
          strokeOpacity={opacityPrimary}
          strokeWidth="0.65"
        />
      </svg>
    </div>
  );
}
