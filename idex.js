const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Endpoint 1: Główna strona (wymagany /)
app.get("/", (req, res) => {
  res.send("Aplikacja DevOps działa poprawnie!");
});

// Endpoint 2: Produkty (wymagany /products)
app.get("/products", (req, res) => {
  res.json([
    { id: 1, name: "Laptop", status: "available" },
    { id: 2, name: "Monitor", status: "out_of_stock" },
  ]);
});

const server = app.listen(PORT, () => {
  console.log(`Serwer na http://localhost:${PORT}`);
});

module.exports = { app, server };
