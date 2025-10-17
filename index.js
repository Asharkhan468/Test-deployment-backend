// server.js
import express from "express";

const app = express();
const PORT =  5000;

// Middleware (optional)
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("🚀 Express server deployed successfully!");
});

// Another example route
app.get("/api", (req, res) => {
  res.json({ message: "API is working fine!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
