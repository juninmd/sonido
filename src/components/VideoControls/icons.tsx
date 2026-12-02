import type { ReactNode } from "react";

function Svg({ children, filled = false }: { children: ReactNode; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const PlayIcon = () => (
  <Svg filled>
    <path d="M8 5.5v13l11-6.5z" stroke="none" />
  </Svg>
);
export const PauseIcon = () => (
  <Svg filled>
    <path d="M8 5h3v14H8zM13 5h3v14h-3z" stroke="none" />
  </Svg>
);
/** Salto de `seconds`: seta circular com o número no centro. */
export const SeekIcon = ({ seconds, forward }: { seconds: number; forward: boolean }) => (
  <Svg>
    <path d={forward ? "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" : "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"} />
    <text x="12" y="15" fontSize="7" textAnchor="middle" fill="currentColor" stroke="none">
      {seconds}
    </text>
  </Svg>
);
export const VolumeIcon = () => (
  <Svg>
    <path d="M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6" />
  </Svg>
);
export const MuteIcon = () => (
  <Svg>
    <path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6" />
  </Svg>
);
export const FullscreenIcon = () => (
  <Svg>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </Svg>
);
export const MinimizeIcon = () => (
  <Svg>
    <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
  </Svg>
);
export const PipIcon = () => (
  <Svg>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <rect x="12" y="12" width="7" height="5" fill="currentColor" />
  </Svg>
);
export const CaptionsIcon = () => (
  <Svg>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M10.5 9.8a2.5 2.5 0 1 0 0 4.4" />
    <path d="M17 9.8a2.5 2.5 0 1 0 0 4.4" />
  </Svg>
);
export const CheckIcon = () => (
  <Svg>
    <path d="M5 12l4 4 9-9" />
  </Svg>
);
