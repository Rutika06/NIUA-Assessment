require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   Root API
========================= */

app.get("/", (req, res) => {
  res.send("Backend is running");
});

/* =========================
   KPI API
========================= */

app.get("/api/kpi", async (req, res) => {
  try {

    const { city } = req.query;

    const where =
      city && city !== "All Cities"
        ? "WHERE tenant = $1"
        : "";

    const values =
      city && city !== "All Cities"
        ? [city]
        : [];

    const result = await pool.query(
      `
      SELECT
        COUNT(*) AS total,

        COUNT(*) FILTER (
          WHERE status = 'Approved'
        ) AS approved,

        COUNT(*) FILTER (
          WHERE status = 'Rejected'
        ) AS rejected,

        COUNT(*) FILTER (
          WHERE status = 'Pending'
        ) AS pending,

        COALESCE(
          SUM(collection_inr),
          0
        ) AS collection

      FROM properties
      ${where}
      `,
      values
    );

    const r = result.rows[0];

    res.json({
      total: Number(r.total),
      approved: Number(r.approved),
      rejected: Number(r.rejected),
      pending: Number(r.pending),
      collection: Number(r.collection),
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }
});

/* =========================
   Chart API
========================= */

app.get("/api/chart", async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT
        tenant AS city,

        ROUND(
          SUM(collection_inr)
        ) AS collection,

        COUNT(*) FILTER (
          WHERE status='Approved'
        ) AS approved,

        COUNT(*) FILTER (
          WHERE status='Rejected'
        ) AS rejected,

        COUNT(*) FILTER (
          WHERE status='Pending'
        ) AS pending

      FROM properties

      GROUP BY tenant

      ORDER BY tenant
    `);

    res.json(
      result.rows.map((r) => ({
        city: r.city,
        collection: Number(r.collection),

        Approved: Number(r.approved),

        Rejected: Number(r.rejected),

        Pending: Number(r.pending),
      }))
    );

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }
});

/* =========================
   Summary API
========================= */

app.get("/api/summary", async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT
        tenant,

        COUNT(*) AS total,

        COUNT(*) FILTER (
          WHERE status='Approved'
        ) AS approved,

        COUNT(*) FILTER (
          WHERE status='Rejected'
        ) AS rejected,

        COUNT(*) FILTER (
          WHERE status='Pending'
        ) AS pending,

        ROUND(
          SUM(collection_inr)
        ) AS collected

      FROM properties

      GROUP BY tenant

      ORDER BY tenant
    `);

    const summary = result.rows
      .map(
        (r) =>
          `${r.tenant}: total=${r.total}, approved=${r.approved}, rejected=${r.rejected}, pending=${r.pending}, collected=₹${r.collected}`
      )
      .join("\n");

    res.json({ summary });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }
});

/* =========================
   Full Properties API
========================= */

app.get("/api/properties", async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT * FROM properties
      ORDER BY id
    `);

    res.json(result.rows);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }
});

/* =========================
   Start Server
========================= */

app.listen(5000, () => {

  console.log(
    "Backend running on http://localhost:5000"
  );

});