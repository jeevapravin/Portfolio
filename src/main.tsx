import { Component, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/inter-tight/index.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './styles.css'
import './opening.css'
import './world.css'
import './polish.css'
import './flight.css'
import './review.css'
import './midnight.css'
import App from './App'
class Fallback extends Component<{ children: ReactNode }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      <main className="chapter">
        <h1>Jeeva Pravin</h1>
        <p>
          The scene couldn’t load. You can still{' '}
          <a className="inline-link" href="/resume.pdf">
            view my résumé
          </a>{' '}
          or{' '}
          <a className="inline-link" href="mailto:jeevapravinhere@gmail.com">
            email me
          </a>
          .
        </p>
        <a className="btn w-fit mt-6" href="/">
          Try again
        </a>
      </main>
    ) : (
      this.props.children
    )
  }
}
createRoot(document.getElementById('root')!).render(
  <MotionConfig reducedMotion="user">
    <Fallback>
      <App />
    </Fallback>
  </MotionConfig>,
)
