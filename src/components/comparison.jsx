import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Cell
} from "recharts";

const COLORS = ["#6366f1","#10b981","#f59e0b","#06b6d4","#ef4444",
                 "#8b5cf6","#14b8a6","#f97316","#3b82f6","#ec4899"];

const DarkTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1a1d27", border: "1px solid #2d3148", borderRadius: 10, padding: "10px 14px" }}>
      <p style={{ color: "#e2e8f0", fontWeight: 600, marginBottom: 4 }}>{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color, fontSize: 13, marginBottom: 2 }}>
          {p.name}: {p.dataKey === "collection" ? `₹${p.value.toLocaleString("en-IN")}` : p.value}
        </p>
      ))}
    </div>
  );
};

const CustomLegend = () => (
  <div style={{ display: "flex", justifyContent: "center", gap: 24, marginTop: 10 }}>
    {[
      { label: "Approved", color: "#10b981" },
      { label: "Rejected", color: "#ef4444" },
      { label: "Pending",  color: "#f59e0b" },
    ].map((item) => (
      <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ width: 10, height: 10, borderRadius: 3, background: item.color }} />
        <span style={{ color: "#7c85a2", fontSize: 12 }}>{item.label}</span>
      </div>
    ))}
  </div>
);

export default function ComparisonChart({ allData }) {

  const chartData = allData.map((item, i) => ({
    ...item,
    color: COLORS[i % COLORS.length],
  }));

  return (
    <div style={{
      background: "#1a1d27",
      borderRadius: 14,
      padding: 24,
      border: "1px solid #2d3148",
      display: "flex",
      flexDirection: "column",
      gap: 32
    }}>

      {/* ── Chart 1: Collection ── */}
      <div>
        <h3 style={{
          color: "#e2e8f0",
          fontSize: 15,
          fontWeight: 600,
          marginBottom: 4
        }}>
          Total Collection per City
        </h3>

        <p style={{
          color: "#7c85a2",
          fontSize: 12,
          marginBottom: 16
        }}>
          In Indian Rupees
        </p>

        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={chartData}
            margin={{ top: 4, right: 4, bottom: 4, left: 0 }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#2d3148"
              vertical={false}
            />

            <XAxis
              dataKey="city"
              tick={{ fill: "#7c85a2", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#7c85a2", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
            />

            <Tooltip
              content={<DarkTooltip />}
              cursor={{ fill: "#ffffff06" }}
            />

            <Bar
              dataKey="collection"
              radius={[6, 6, 0, 0]}
            >
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>

          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Divider ── */}
      <div style={{ borderTop: "1px solid #2d3148" }} />

      {/* ── Chart 2: Status ── */}
      <div>

        <h3 style={{
          color: "#e2e8f0",
          fontSize: 15,
          fontWeight: 600,
          marginBottom: 4
        }}>
          Approved vs Rejected vs Pending
        </h3>

        <p style={{
          color: "#7c85a2",
          fontSize: 12,
          marginBottom: 16
        }}>
          All cities breakdown
        </p>

        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={chartData}
            barCategoryGap="25%"
            barGap={3}
            margin={{ top: 4, right: 4, bottom: 4, left: 0 }}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#2d3148"
              vertical={false}
            />

            <XAxis
              dataKey="city"
              tick={{ fill: "#7c85a2", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#7c85a2", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              content={<DarkTooltip />}
              cursor={{ fill: "#ffffff06" }}
            />

            <Bar
              dataKey="Approved"
              fill="#10b981"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="Rejected"
              fill="#ef4444"
              radius={[4, 4, 0, 0]}
            />

            <Bar
              dataKey="Pending"
              fill="#f59e0b"
              radius={[4, 4, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>

        <CustomLegend />

      </div>

    </div>
  );
}