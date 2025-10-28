import { Client } from "@notionhq/client";

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

export async function getProductsFromNotion() {
  try {
    const response = await notion.request({
      path: `databases/${process.env.NOTION_DATABASE_ID}/query`,
      method: "POST",
    });

    const products = (response.results || []).map((page) => {
      const props = page.properties;
      return {
        name: props["Name"]?.title?.[0]?.plain_text || "Untitled",
        price: props["Price"]?.number || 0,
      };
    });

    console.log(`✅ ${products.length} products fetched from Notion`);
    return products;
  } catch (error) {
    console.error("❌ Notion Error (new syntax):", error.message);
    return [];
  }
}
