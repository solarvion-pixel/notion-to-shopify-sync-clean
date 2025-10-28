const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Make sure your sync function is defined above
// async function syncNotionToShopify() { ... }

app.get("/sync", async (req, res) => {
  try {
    await syncNotionToShopify();
    res.send("✅ Products synced successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("❌ Sync failed!");
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
