import FloatingElements from './components/FloatingElements';
import Hero from './components/Hero';
import ThingsFiguredOut from './components/ThingsFiguredOut';
import DidntExpect from './components/DidntExpect';
import OneProblem from './components/OneProblem';
import EyeContactReport from './components/EyeContactReport';
import WhatIThink from './components/WhatIThink';
import FinalSection from './components/FinalSection';
import MoodFixSection from './components/MoodFixSection';
import Footer from './components/Footer';

export default function App() {
  const handleReveal = () => {
    document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="app">
      <FloatingElements />
      <Hero onReveal={handleReveal} />
      <main id="main-content">
        <ThingsFiguredOut />
        <DidntExpect />
        <OneProblem />
        <EyeContactReport />
        <WhatIThink />
        <FinalSection />
        <MoodFixSection />
        <Footer />
      </main>
    </div>
  );
}
