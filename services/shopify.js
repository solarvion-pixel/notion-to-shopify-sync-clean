import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const shopify = axios.create({
  baseURL: `https://${process.env.SHOPIFY_STORE_URL}/admin/api/2023-10`,
  headers: {
    "X-Shopify-Access-Token": process.env.SHOPIFY_ACCESS_TOKEN,
    "Content-Type": "application/json",
  },
});

export async function createShopifyProduct(product) {
  try {
    const response = await shopify.post("/products.json", {
      product: {
        title: product.name,
        body_html: product.description || "",
        vendor: product.vendor || "Notion",
        tags: product.tags || "",
        variants: [
          {
            price: product.price || "0.00",
          },
        ],
      },
    });

    console.log(`✅ Product created: ${response.data.product.title}`);
  } catch (error) {
    console.error("❌ Shopify Error:", error.response?.data || error.message);
  }
}
