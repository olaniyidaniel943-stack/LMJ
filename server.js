const express = require("express");
const helmet = require("helmet");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", application: "LMJ Digital Platform" });
});

// Starter endpoint: connect a verified email provider or database before production.
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body || {};
  if (![name, email, message].every(value => typeof value === "string" && value.trim())) {
    return res.status(400).json({ error: "Please provide your name, email and message." });
  }
  if (name.length > 100 || email.length > 254 || message.length > 3000) {
    return res.status(400).json({ error: "One or more fields are too long." });
  }
  return res.status(202).json({
    message: "Your message has been received by this demo interface. Message delivery is not configured yet."
  });
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, () => {
  console.log(`LMJ platform running at http://localhost:${PORT}`);
});
