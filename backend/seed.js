require("dotenv").config();

const fs = require("fs");
const pool = require("./db");

const data = JSON.parse(
  fs.readFileSync("./properties.json", "utf-8")
);

async function seedData() {
  try {

    await pool.query(`
      CREATE TABLE IF NOT EXISTS properties (
        id SERIAL PRIMARY KEY,
        property_id VARCHAR(50),
        tenant VARCHAR(100),
        owner_name VARCHAR(100),
        property_type VARCHAR(100),
        ward VARCHAR(50),
        area_sqft INTEGER,
        status VARCHAR(50),
        annual_tax_inr NUMERIC,
        collection_inr NUMERIC,
        registration_date DATE,
        floor_count INTEGER,
        address TEXT
      );
    `);

    for (const item of data) {
      await pool.query(
        `
        INSERT INTO properties (
          property_id,
          tenant,
          owner_name,
          property_type,
          ward,
          area_sqft,
          status,
          annual_tax_inr,
          collection_inr,
          registration_date,
          floor_count,
          address
        )
        VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12
        )
        `,
        [
          item.property_id,
          item.tenant,
          item.owner_name,
          item.property_type,
          item.ward,
          item.area_sqft,
          item.status,
          item.annual_tax_inr,
          item.collection_inr,
          item.registration_date,
          item.floor_count,
          item.address
        ]
      );
    }

    console.log("Database seeded successfully");
    process.exit();

  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedData();