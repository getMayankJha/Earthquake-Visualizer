import { Activity, AlertTriangle, TrendingUp } from 'lucide-react';
import type { EarthquakeFeature } from '../types/earthquake';

interface InfoPanelProps {
  earthquakes: EarthquakeFeature[];
  minMagnitude: number;
  onMagnitudeChange: (value: number) => void;
  lastUpdated: number;
}

export default function InfoPanel({
  earthquakes,
  minMagnitude,
  onMagnitudeChange,
  lastUpdated,
}: InfoPanelProps) {
  const filteredEarthquakes = earthquakes.filter(
    eq => eq.properties.mag >= minMagnitude
  );

  const stats = {
    total: filteredEarthquakes.length,
    significant: filteredEarthquakes.filter(eq => eq.properties.sig > 600).length,
    tsunami: filteredEarthquakes.filter(eq => eq.properties.tsunami === 1).length,
    avgMagnitude:
      filteredEarthquakes.reduce((sum, eq) => sum + eq.properties.mag, 0) /
      (filteredEarthquakes.length || 1),
    maxMagnitude: Math.max(...filteredEarthquakes.map(eq => eq.properties.mag), 0),
  };

  const magnitudeRanges = [
    { range: '6.0+', count: filteredEarthquakes.filter(eq => eq.properties.mag >= 6).length, color: 'bg-red-600' },
    { range: '5.0-5.9', count: filteredEarthquakes.filter(eq => eq.properties.mag >= 5 && eq.properties.mag < 6).length, color: 'bg-orange-600' },
    { range: '4.0-4.9', count: filteredEarthquakes.filter(eq => eq.properties.mag >= 4 && eq.properties.mag < 5).length, color: 'bg-amber-500' },
    { range: '3.0-3.9', count: filteredEarthquakes.filter(eq => eq.properties.mag >= 3 && eq.properties.mag < 4).length, color: 'bg-yellow-400' },
    { range: '2.0-2.9', count: filteredEarthquakes.filter(eq => eq.properties.mag >= 2 && eq.properties.mag < 3).length, color: 'bg-lime-500' },
    { range: '0-1.9', count: filteredEarthquakes.filter(eq => eq.properties.mag < 2).length, color: 'bg-green-500' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-1">
          Earthquake Visualizer
        </h1>
        <p className="text-sm text-gray-500">
          Last updated: {new Date(lastUpdated).toLocaleTimeString()}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-gray-600">Total Events</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
        </div>

        <div className="bg-orange-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-orange-600" />
            <span className="text-sm font-medium text-gray-600">Avg Magnitude</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {stats.avgMagnitude.toFixed(1)}
          </p>
        </div>

        <div className="bg-red-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="text-sm font-medium text-gray-600">Max Magnitude</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">
            {stats.maxMagnitude.toFixed(1)}
          </p>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">🌊</span>
            <span className="text-sm font-medium text-gray-600">Tsunami Alerts</span>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.tsunami}</p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Minimum Magnitude: {minMagnitude.toFixed(1)}
        </label>
        <input
          type="range"
          min="0"
          max="7"
          step="0.5"
          value={minMagnitude}
          onChange={(e) => onMagnitudeChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0.0</span>
          <span>7.0+</span>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">
          Distribution by Magnitude
        </h3>
        <div className="space-y-2">
          {magnitudeRanges.map((range) => (
            <div key={range.range} className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded ${range.color}`}></div>
              <span className="text-sm text-gray-700 w-20">{range.range}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full ${range.color} transition-all duration-300`}
                  style={{
                    width: `${(range.count / stats.total) * 100}%`,
                  }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-600 w-8 text-right">
                {range.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Data source: USGS Earthquake Hazards Program
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Showing earthquakes from the last 24 hours
        </p>
      </div>
    </div>
  );
}
