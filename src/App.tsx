import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import EarthquakeMap from './components/EarthquakeMap';
import InfoPanel from './components/InfoPanel';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { fetchEarthquakes } from './services/earthquakeService';
import type { EarthquakeData } from './types/earthquake';

function App() {
  const [data, setData] = useState<EarthquakeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [minMagnitude, setMinMagnitude] = useState(0);

  const loadEarthquakes = async () => {
    try {
      setLoading(true);
      setError(null);
      const earthquakeData = await fetchEarthquakes();
      setData(earthquakeData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load earthquake data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEarthquakes();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={loadEarthquakes} />;
  }

  if (!data || data.features.length === 0) {
    return <ErrorMessage message="No earthquake data available at this time." />;
  }

  return (
    <div className="h-screen flex flex-col lg:flex-row bg-gray-100">
      <aside className="w-full lg:w-96 lg:h-screen overflow-y-auto p-4 flex-shrink-0">
        <InfoPanel
          earthquakes={data.features}
          minMagnitude={minMagnitude}
          onMagnitudeChange={setMinMagnitude}
          lastUpdated={data.metadata.generated}
        />
      </aside>

      <main className="flex-1 relative h-96 lg:h-screen">
        <div className="absolute inset-0">
          <EarthquakeMap earthquakes={data.features} minMagnitude={minMagnitude} />
        </div>

        <button
          onClick={loadEarthquakes}
          className="absolute top-4 right-4 bg-white hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-lg shadow-lg transition-colors flex items-center gap-2 z-[1000]"
          title="Refresh data"
        >
          <RefreshCw className="w-4 h-4" />
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </main>
    </div>
  );
}

export default App;
