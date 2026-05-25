const CITIES = ["All Cities","Delhi","Mumbai","Pune","Bengaluru","Chennai",
                 "Hyderabad","Ahmedabad","Kolkata","Jaipur","Lucknow"];

export default function TenantFilter({ selected, onChange }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontSize: 13, color: "#7c85a2" }}>City</span>
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background: "#252836", color: "#e2e8f0", border: "1px solid #2d3148",
          borderRadius: 8, padding: "8px 14px", fontSize: 14, cursor: "pointer",
          outline: "none"
        }}
      >
        {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  );
}