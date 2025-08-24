export default function ETAList() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="font-semibold mb-3">Nearest buses & ETA</h2>
      <div className="space-y-2 text-sm">
        <div className="p-3 rounded-xl border flex justify-between">
          <span>Bus 21A - State Bank → Infosys</span>
          <span className="font-semibold">5 min</span>
        </div>
        <div className="p-3 rounded-xl border flex justify-between">
          <span>Bus 15B - KSRTC → Surathkal</span>
          <span className="font-semibold">12 min</span>
        </div>
      </div>
    </div>
  );
}
