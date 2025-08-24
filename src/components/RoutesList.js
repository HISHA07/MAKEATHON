export default function RoutesList() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="font-semibold mb-3">Suggested routes</h2>
      <div className="space-y-2 text-sm">
        <div className="p-3 rounded-xl border">
          Direct via <span className="text-indigo-700">Route 21</span> <br />
          <span className="text-xs text-gray-500">
            State Bank → Infosys Kottara
          </span>
        </div>
        <div className="p-3 rounded-xl border">
          Connect via <span className="text-indigo-700">Route 15</span> →{" "}
          <span className="text-green-700">Route 21</span> <br />
          <span className="text-xs text-gray-500">
            KSRTC Bus Stand → Lalbagh → Infosys
          </span>
        </div>
      </div>
    </div>
  );
}
