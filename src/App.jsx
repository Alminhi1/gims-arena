// TEMPORARY App: shows the style guide page so we can check the theme.
// The router and real pages come in the next steps.
import { MotionConfig } from 'motion/react'
import DesignSystemPage from './pages/DesignSystemPage'
import ArenaToaster from './components/ArenaToaster'

export default function App() {
  return (
    // MotionConfig makes every animation respect the "reduce motion" setting
    <MotionConfig reducedMotion="user">
      <DesignSystemPage />
      <ArenaToaster />
    </MotionConfig>
  )
}