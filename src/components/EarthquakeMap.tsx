import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import type { EarthquakeFeature } from '../types/earthquake';

interface EarthquakeMapProps {
  earthquakes: EarthquakeFeature[];
  minMagnitude: number;
}

function getMagnitudeColor(magnitude: number): string {
  if (magnitude >= 6) return '#dc2626';
  if (magnitude >= 5) return '#ea580c';
  if (magnitude >= 4) return '#f59e0b';
  if (magnitude >= 3) return '#facc15';
  if (magnitude >= 2) return '#84cc16';
  return '#22c55e';
}

function getMagnitudeRadius(magnitude: number): number {
  return Math.max(magnitude * 3, 4);
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleString();
}

export default function EarthquakeMap({ earthquakes, minMagnitude }: EarthquakeMapProps) {
  const filteredEarthquakes = earthquakes.filter(
    eq => eq.properties.mag >= minMagnitude
  );

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      className="w-full h-full"
      style={{ background: '#1e293b' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {filteredEarthquakes.map((earthquake) => {
        const [lng, lat, depth] = earthquake.geometry.coordinates;
        const { mag, place, time, url, tsunami } = earthquake.properties;

        return (
          <CircleMarker
            key={earthquake.id}
            center={[lat, lng]}
            radius={getMagnitudeRadius(mag)}
            fillColor={getMagnitudeColor(mag)}
            color="#fff"
            weight={1}
            opacity={0.8}
            fillOpacity={0.6}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg mb-2">
                  M {mag.toFixed(1)} - {place}
                </h3>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-semibold">Time:</span> {formatDate(time)}
                  </p>
                  <p>
                    <span className="font-semibold">Depth:</span> {depth.toFixed(2)} km
                  </p>
                  <p>
                    <span className="font-semibold">Coordinates:</span> {lat.toFixed(3)}°, {lng.toFixed(3)}°
                  </p>
                  {tsunami === 1 && (
                    <p className="text-red-600 font-semibold">⚠️ Tsunami Warning</p>
                  )}
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline block mt-2"
                  >
                    View Details →
                  </a>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
