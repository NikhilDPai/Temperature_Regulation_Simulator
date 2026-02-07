import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import ANSBlueprint from './components/sections/ANSBlueprint';
import TemperatureLab from './components/sections/TemperatureLab';
import ActivityComparison from './components/sections/ActivityComparison';
import TrainingAdaptation from './components/sections/TrainingAdaptation';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />

        {/* Placeholder Sections */}
        <ANSBlueprint />

        <TemperatureLab />

        <ActivityComparison />

        <TrainingAdaptation />
      </main>
    </>
  );
}

export default App;
