import type { ReactNode } from 'react'
import './demo.css'

/** Shared by the four demo sites (/demo/salon, /demo/cafe, /demo/dental, /demo/tour). */
export default function DemoLayout({ children }: { children: ReactNode }) {
  return children
}
