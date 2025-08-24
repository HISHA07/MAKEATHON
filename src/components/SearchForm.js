export default function SearchForm() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="font-semibold mb-3">Plan your trip</h2>
      <div className="grid grid-cols-1 gap-3">
        <div>
          <label className="text-xs text-gray-500">From</label>
          <input
            list="stops"
            className="w-full mt-1 px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g., State Bank"
          />
        </div>
        <div>
          <label className="text-xs text-gray-500">To</label>
          <input
            list="stops"
            className="w-full mt-1 px-3 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="e.g., Infosys Kottara"
          />
        </div>
        <datalist id="stops">
          <option value="State Bank" />
          <option value="KSRTC Bus Stand" />
          <option value="Lalbagh" />
          <option value="Kadri Park" />
        </datalist>
        <div className="flex gap-2">
          <button className="flex-1 px-3 py-2 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-700">
            Find Routes
          </button>
          <button className="px-3 py-2 rounded-xl bg-gray-100 text-sm">
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
