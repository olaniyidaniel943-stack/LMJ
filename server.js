const express = require("express");
const helmet = require("helmet");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");
const assetsDir = path.join(__dirname, "assets");

// Security headers. Static media is served from the project assets directory.
app.use(helmet());
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));

app.use("/assets", express.static(assetsDir, {
  fallthrough: false,
  maxAge: "1d",
  setHeaders(res) {
    res.setHeader("X-Content-Type-Options", "nosniff");
  }
}));
app.use(express.static(publicDir, { maxAge: "1h" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", application: "LMJ Public Information Platform" });
});

// Contact delivery is intentionally disabled until a verified recipient and mail provider are configured.
app.post("/api/contact", (_req, res) => {
  res.status(503).json({
    error: "The contact form is not connected yet. No message has been sent or stored."
  });
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.listen(PORT, () => {
  console.log(`LMJ platform running at http://localhost:${PORT}`);
});