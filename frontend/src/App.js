import "@/App.css";

// Components
import HeroSection from './components/HeroSection';
import Timeline from './components/Timeline';
import BigBrother from './components/BigBrother';
import EventDetails from './components/EventDetails';
import RSVPForm from './components/RSVPForm';
import WishesWall from './components/WishesWall';
import GlobalBlessings from './components/GlobalBlessings';
import FutureVault from './components/FutureVault';
import AudioPlayer from './components/AudioPlayer';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App bg-cream min-h-screen" data-testid="app-container">
      {/* Grain overlay for texture */}
      <div className="grain-overlay"></div>

      {/* Main sections */}
      <HeroSection />
      <Timeline />
      <BigBrother />
      <EventDetails />
      <RSVPForm />
      <WishesWall />
      <GlobalBlessings />
      <FutureVault />
      <Footer />

      {/* Audio player */}
      <AudioPlayer />
    </div>
  );
}

export default App;
