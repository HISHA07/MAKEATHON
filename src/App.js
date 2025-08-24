import { useState, useEffect } from "react";
import SplashScreen from "./components/SplashScreen";
import Header from "./components/Header";
import SearchForm from "./components/SearchForm";
import ETAList from "./components/ETAList";
import RoutesList from "./components/RoutesList";
import MapView from "./components/MapView";
import BusStopDisplay from "./components/BusStopDisplay";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("user");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />; // Only logo first
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header
        onStartDemo={() => console.log("Demo started")}
        onReset={() => console.log("Demo reset")}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab("user")}
            className={`px-4 py-2 rounded-2xl ${
              activeTab === "user"
                ? "bg-indigo-600 text-white"
                : "bg-white border"
            }`}
          >
            User App
          </button>
          <button
            onClick={() => setActiveTab("display")}
            className={`px-4 py-2 rounded-2xl ${
              activeTab === "display"
                ? "bg-indigo-600 text-white"
                : "bg-white border"
            }`}
          >
            Bus Stop Display
          </button>
        </div>

        {activeTab === "user" && (
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-4">
              <SearchForm />
              <ETAList />
              <RoutesList />
            </div>
            <MapView />
          </div>
        )}

        {activeTab === "display" && <BusStopDisplay />}
      </main>
    </div>
  );
}
