import type { ReactNode } from 'react'
import '../demo/demo.css'

/**
 * Personal demos (urigod.ge/p/<slug>): sites made for one business, sent to its owner as a link.
 * Nothing on the main site links here, every page is noindex, and the sitemap leaves them out.
 * The list of them is at /p/chemi.
 */
export default function PersonalLayout({ children }: { children: ReactNode }) {
  return children
}
