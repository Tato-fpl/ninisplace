import { useState } from 'react'
import Header from './components/Header'
import Forum from './components/Forum'
import AIChat from './components/AIChat'
import PsychDirectory from './components/PsychDirectory'
import CrisisButton from './components/CrisisButton'

export default function App() {
  const [view, setView] = useState('forum')

  return (
    <div className="app">
      <Header view={view} setView={setView} />
      <main className="main">
        {view === 'forum' && <Forum />}
        {view === 'chat' && <AIChat />}
        {view === 'psicologos' && <PsychDirectory />}
      </main>
      <CrisisButton />
    </div>
  )
}
