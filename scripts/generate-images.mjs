import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = "AIzaSyATvwruQ8trIYD4MulKz14bYISty8G3cd4";

const products = [
  {
    id: "1",
    name: "3D Rainbow Star",
    prompt: "Product photo of a handmade 3D Kandi star craft made of colorful plastic pony beads in rainbow colors (red, orange, yellow, green, blue, purple). The star has 12 points and is about 6 inches across, intricate geometric 3D beadwork pattern. Clean white background, studio product photography lighting.",
    filename: "rainbow-star.png"
  },
  {
    id: "2",
    name: "Galaxy Glow Star",
    prompt: "Product photo of a handmade 3D Kandi star made of purple and dark blue plastic pony beads with white accent beads. 8-point geometric star design, galaxy cosmic color theme. Clean white background, studio product photography.",
    filename: "galaxy-star.png"
  },
  {
    id: "3",
    name: "Sunset Cuff",
    prompt: "Product photo of a wide Kandi cuff bracelet made of orange, pink, and yellow plastic pony beads in an X-base weave pattern. About 6 rows wide, sunset gradient colors. Clean white background, studio product photography.",
    filename: "sunset-cuff.png"
  },
  {
    id: "4",
    name: "PLUR Bracelet",
    prompt: "Product photo of a simple single-strand Kandi bracelet made of blue, teal, and white plastic pony beads with letter beads spelling PLUR. Classic rave bracelet style on elastic cord. Clean white background.",
    filename: "plur-bracelet.png"
  },
  {
    id: "5",
    name: "UV Reactive Star",
    prompt: "Product photo of a 3D Kandi star made of bright neon pink, neon green, and neon yellow plastic pony beads. 6-point star design, vibrant fluorescent colors. Clean white background, studio lighting.",
    filename: "uv-star.png"
  },
  {
    id: "6",
    name: "Pastel Cuff",
    prompt: "Product photo of a wide Kandi cuff bracelet in soft pastel pink, baby blue, and white plastic pony beads. 8 rows wide with heart pattern. Clean white background, studio product photography.",
    filename: "pastel-cuff.png"
  },
  {
    id: "7",
    name: "Rainbow Set",
    prompt: "Product photo of 5 single-strand Kandi bracelets in rainbow colors, each made of different colored plastic pony beads - red, orange, yellow, green, blue. Laid out together on white background.",
    filename: "rainbow-set.png"
  },
  {
    id: "8",
    name: "Monochrome Star",
    prompt: "Product photo of a 3D Kandi star made of black, clear transparent, and silver metallic plastic pony beads. 8-point star design, elegant monochrome color scheme. Clean white background.",
    filename: "monochrome-star.png"
  }
];

async function generateImage(prompt, filename) {
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  console.log(`Generating: ${filename}...`);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp-image-generation",
      contents: prompt,
      config: {
        responseModalities: ["TEXT", "IMAGE"],
      },
    });

    if (response.candidates && response.candidates[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const imageData = part.inlineData.data;
          const buffer = Buffer.from(imageData, "base64");
          const outputPath = path.join(__dirname, "../public/images", filename);

          fs.mkdirSync(path.dirname(outputPath), { recursive: true });
          fs.writeFileSync(outputPath, buffer);

          console.log(`✓ Saved: ${outputPath}`);
          return true;
        }
      }
    }
    console.log(`✗ No image in response for ${filename}`);
    return false;
  } catch (error) {
    console.error(`✗ Error generating ${filename}:`, error.message || error);
    return false;
  }
}

async function main() {
  console.log("🎨 Generating Kandi product images with Gemini...\n");

  for (const product of products) {
    await generateImage(product.prompt, product.filename);
    // Delay between requests to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 3000));
  }

  console.log("\n✨ Done! Update lib/products.ts with the new image paths.");
}

main();
