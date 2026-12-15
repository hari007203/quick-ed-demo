import { startTransition, useCallback, useState } from 'react';
import App from './App.jsx';
import CinematicIntro from './components/CinematicIntro.jsx';

export default function AppRoot() {
  const [introComplete, setIntroComplete] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const completeIntro = useCallback(() => startTransition(() => setIntroComplete(true)), []);
  return <CinematicIntro onComplete={completeIntro}><App introComplete={introComplete} /></CinematicIntro>;
}
