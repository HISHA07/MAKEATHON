export default function MapView() {
  return (
    <div className="md:col-span-2 bg-white rounded-2xl shadow overflow-hidden">
      <div className="h-96 flex items-center justify-center text-gray-500">
        <p>[Map Placeholder – integrate Leaflet or Google Maps here]</p>
      </div>
      <div className="p-3 border-t text-xs text-gray-500 flex items-center justify-between">
        <div>OpenStreetMap + Leaflet • Demo data only</div>
        <div>Status: Idle</div>
      </div>
    </div>
  );
}
