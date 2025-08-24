export default function Header({ onStartDemo, onReset }) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white grid place-items-center font-bold">
          N
        </div>
        <div>
          <h1 className="text-xl font-semibold leading-tight">
            NAVIGO{" "}
            <span className="text-sm align-top font-medium text-indigo-600">
              (Networked Advanced Vehicle Information & Guidance Optimizer)
            </span>
          </h1>
          <p className="text-xs text-gray-500">
            Smart bus tracking • ETA • Route guidance • Bus stop display
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={onStartDemo}
            className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-700"
          >
            Start Demo
          </button>
          <button
            onClick={onReset}
            className="px-3 py-1.5 rounded-xl bg-gray-200 text-gray-800 text-sm hover:bg-gray-300"
          >
            Reset
          </button>
        </div>
      </div>
    </header>
  );
}
