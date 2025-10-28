export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mb-4"></div>
        <p className="text-xl font-semibold text-gray-700">Loading earthquake data...</p>
        <p className="text-sm text-gray-500 mt-2">Fetching latest seismic activity</p>
      </div>
    </div>
  );
}
