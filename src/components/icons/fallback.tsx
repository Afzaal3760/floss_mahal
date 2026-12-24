// Animated fallback icons (lucide-animated.com has no cart/star/package/gift/mail/minus/trash
// in its registry, so these follow the same hover-animation style with framer-motion).
import { motion, type TargetAndTransition } from 'motion/react'
import type { ReactNode } from 'react'

function Wrap({ size = 24, className = '', children, anim = { rotate: [0, -8, 8, 0], scale: [1, 1.12, 1] } }:
  { size?: number; className?: string; children: ReactNode; anim?: TargetAndTransition }) {
  return (
    <motion.span className={`inline-flex ${className}`} whileHover={anim} transition={{ duration: 0.45 }}
      style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round">{children}</svg>
    </motion.span>
  )
}
type P = { size?: number; className?: string }

export const CartIcon = ({ size, className }: P) => (
  <Wrap size={size} className={className} anim={{ x: [0, 2, -1, 0], rotate: [0, -4, 0] }}>
    <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </Wrap>)
export const StarIcon = ({ size, className }: P) => (
  <Wrap size={size} className={className} anim={{ rotate: [0, 20, -10, 0], scale: [1, 1.2, 1] }}>
    <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.532.532 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.532.532 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.532.532 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.532.532 0 0 1 .294-.906l5.165-.755a2.123 2.123 0 0 0 1.597-1.16z" />
  </Wrap>)
export const PackageIcon = ({ size, className }: P) => (
  <Wrap size={size} className={className} anim={{ y: [0, -3, 0] }}>
    <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
    <path d="M12 22V12" /><path d="m3.3 7 8.7 5 8.7-5" />
  </Wrap>)
export const GiftIcon = ({ size, className }: P) => (
  <Wrap size={size} className={className} anim={{ rotate: [0, -6, 6, 0], y: [0, -2, 0] }}>
    <rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13" />
    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5" />
  </Wrap>)
export const MailIcon = ({ size, className }: P) => (
  <Wrap size={size} className={className} anim={{ y: [0, -2, 0], rotate: [0, -3, 3, 0] }}>
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Wrap>)
export const MinusIcon = ({ size, className }: P) => (
  <Wrap size={size} className={className} anim={{ scaleX: [1, 0.6, 1] }}><path d="M5 12h14" /></Wrap>)
export const TrashIcon = ({ size, className }: P) => (
  <Wrap size={size} className={className} anim={{ rotate: [0, -8, 8, 0] }}>
    <path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </Wrap>)
