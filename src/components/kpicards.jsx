export default function KPICards({ data = [] }) {

  const total = data.length;

  const approved =
    data.filter((p) => p.status === "Approved").length;

  const rejected =
    data.filter((p) => p.status === "Rejected").length;

  const pending =
    data.filter((p) => p.status === "Pending").length;

  const collection =
    data.reduce(
      (s, p) => s + Number(p.collection_inr || 0),
      0
    );

  const cards = [
    {
      label: "Total Registered",
      value: total,
      accent: "#f3ecf2",
      bg: "#f907b8",
    },
    {
      label: "Approved",
      value: approved,
      accent: "#f8faf9",
      bg: "#a308fc",
    },
    {
      label: "Rejected",
      value: rejected,
      accent: "#fbfbfb",
      bg: "#09b4f8",
    },
    {
      label: "Pending",
      value: pending,
      accent: "#fafaf9",
      bg: "#04f983",
    },
    {
      label: "Total Collection",
      value: `₹${(collection / 100000).toFixed(1)}L`,
      accent: "#f40606",
      bg: "#c5f906",
    },
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        flexWrap: "wrap"
      }}
    >

      {cards.map((card) => (

        <div
          key={card.label}
          style={{
            flex: "1 1 160px",
            background: card.bg,
            border: `1px solid ${card.accent}33`,
            borderRadius: 14,
            padding: "20px 22px",
            borderTop: `3px solid ${card.accent}`,
            transition: "transform 0.2s",
          }}

          onMouseEnter={(e) =>
            (e.currentTarget.style.transform =
              "translateY(-3px)")
          }

          onMouseLeave={(e) =>
            (e.currentTarget.style.transform =
              "translateY(0)")
          }
        >

          {/* Label */}
          <div
            style={{
              fontSize: 20,
              fontWeight: "bold",
              color: "#ffffff",
              marginBottom: 10,
            }}
          >
            {card.label}
          </div>

          {/* Value */}
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: card.accent,
            }}
          >
            {card.value}
          </div>

        </div>

      ))}

    </div>
  );
}