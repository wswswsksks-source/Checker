const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/status", (req, res) => {
  res.json({
    online: true,
    name: "X99 Nebar",
    message: "Dashboard aktif"
  });
});

app.listen(PORT, () => {
  console.log(`X99 Nebar berjalan di port ${PORT}`);
});
