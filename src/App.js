import { useState, useMemo, useEffect } from "react";
import KPICards from "./components/kpicards";
import TenantFilter from "./components/tenantfilter";
import ComparisonChart from "./components/comparison";
import ChatAssistant from "./components/chatass";
import "./App.css";

export default function App() {

  const [selectedCity, setSelectedCity] = useState("All Cities");

  const [allData, setAllData] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch chart + property data
  useEffect(() => {

    // Chart API
    fetch("http://localhost:5000/api/chart")
      .then((res) => res.json())
      .then((data) => {
        setChartData(data);
      })
      .catch((err) => console.error(err));

    // Full property data
    fetch("http://localhost:5000/api/properties")
      .then((res) => res.json())
      .then((data) => {
        setAllData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

  }, []);

  // Filter city data
  const filtered = useMemo(() => {
    return selectedCity === "All Cities"
      ? allData
      : allData.filter((p) => p.tenant === selectedCity);
  }, [selectedCity, allData]);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="app">

      <header className="header">
        <div className="header-left">
          <div>
            <h1 className="title">
              UPYOG Multi-Tenant Platform
            </h1>

            <p className="subtitle">
              Property Tax Analytics Dashboard
            </p>
          </div>
        </div>

        <TenantFilter
          selected={selectedCity}
          onChange={setSelectedCity}
        />
      </header>

      <main className="main">

        <KPICards data={filtered} />

        <div className="bottom-grid">

          <ComparisonChart allData={chartData} />

          <ChatAssistant allData={filtered} />

        </div>

      </main>

    </div>
  );
}