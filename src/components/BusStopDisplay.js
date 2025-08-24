export default function BusStopDisplay() {
  return (
    <div className="bg-black text-white rounded-2xl shadow p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 rounded-2xl bg-indigo-600 grid place-items-center font-bold">
          N
        </div>
        <div>
          <div className="text-2xl font-semibold">NAVIGO – Next Arrivals</div>
          <div className="text-sm text-gray-300">
            Live at: <span className="font-medium">State Bank Bus Stand</span>
          </div>
        </div>
        <div className="ml-auto text-right text-gray-300 text-sm">
          <div>12:45:12</div>
          <div className="text-xs">Demo feed</div>
        </div>
      </div>
      <div className="grid grid-cols-6 gap-2 text-sm">
        <div className="col-span-2 font-semibold text-gray-300">Route</div>
        <div className="font-semibold text-gray-300">Bus #</div>
        <div className="font-semibold text-gray-300">Distance</div>
        <div className="font-semibold text-gray-300">ETA</div>
        <div className="font-semibold text-gray-300">Status</div>

        {/* Demo rows */}
        <div className="col-span-2">State Bank → Infosys</div>
        <div>21A</div>
        <div>1.2 km</div>
        <div>5 min</div>
        <div>
          <span className="px-2 py-0.5 rounded-lg text-xs bg-green-600">
            Arriving
          </span>
        </div>
      </div>
    </div>
  );
}
