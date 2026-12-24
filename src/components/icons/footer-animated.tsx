import type { Variants } from "motion/react";
import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import { cn } from "@/lib/utils";

export type FooterAnimatedIconName = "home" | "info" | "layout-grid" | "calendar" | "mail" | "circle-help" | "credit-card" | "lock" | "youtube";

export interface FooterAnimatedIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface FooterAnimatedIconProps extends HTMLAttributes<HTMLDivElement> {
  name: FooterAnimatedIconName;
  size?: number;
}

const DRAW: Variants = {
  normal: { pathLength: 1, opacity: 1, scale: 1, rotate: 0 },
  animate: {
    pathLength: [0, 1],
    opacity: [0.65, 1],
    scale: [1, 1.08, 1],
    rotate: [0, -5, 0],
    transition: { duration: 0.55, ease: "easeInOut" },
  },
};

const ICON_PATHS: Record<FooterAnimatedIconName, string> = {
  home: "m3 10 9-7 9 7M5 9v12h14V9m-9 12v-7h4v7",
  info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v.01M12 11v5",
  "layout-grid": "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  calendar: "M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Zm3 10h3v3H8z",
  mail: "M3 5h18v14H3zM3 7l9 7 9-7",
  "circle-help": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-3-13a3 3 0 1 1 5.2 2c-1.2 1.1-2.2 1.4-2.2 3m0 4h.01",
  "credit-card": "M2 5h20v14H2zM2 10h20M6 15h4",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2",
  youtube: "M22 12s0-4-1-5-5-1-9-1-8 0-9 1-1 5-1 5 0 4 1 5 5 1 9 1 8 0 9-1 1-5 1-5ZM10 9l5 3-5 3z",
};

const FooterAnimatedIcon = forwardRef<FooterAnimatedIconHandle, FooterAnimatedIconProps>(
  ({ name, size = 20, className, onMouseEnter, onMouseLeave, ...props }, ref) => {
    const controls = useAnimation();
    const controlled = useRef(false);

    useImperativeHandle(ref, () => {
      controlled.current = true;
      return {
        startAnimation: () => controls.start("animate"),
        stopAnimation: () => controls.start("normal"),
      };
    });

    const handleEnter = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
      if (controlled.current) onMouseEnter?.(event);
      else controls.start("animate");
    }, [controls, onMouseEnter]);
    const handleLeave = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
      if (controlled.current) onMouseLeave?.(event);
      else controls.start("normal");
    }, [controls, onMouseLeave]);

    return (
      <div className={cn("inline-flex shrink-0", className)} onMouseEnter={handleEnter} onMouseLeave={handleLeave} {...props}>
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <motion.path d={ICON_PATHS[name]} animate={controls} variants={DRAW} />
        </svg>
      </div>
    );
  }
);

FooterAnimatedIcon.displayName = "FooterAnimatedIcon";
export { FooterAnimatedIcon };
