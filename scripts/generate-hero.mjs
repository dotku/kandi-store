import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = "AIzaSyATvwruQ8trIYD4MulKz14bYISty8G3cd4";

const heroImages = [
  {
    name: "hero-bg",
    prompt: "A beautiful flat lay arrangement of colorful handmade Kandi jewelry on a soft pink/purple gradient background. Include 3D Kandi stars in rainbow colors, beaded cuff bracelets, and single strand bracelets made of plastic pony beads. Festival rave aesthetic, vibrant colors, professional product photography, soft diffused lighting. Wide horizontal composition suitable for website hero banner.",
    filename: "hero-bg.png"
  },
  {
    name: "about-hero",
    prompt: "Close-up of hands crafting a colorful 3D Kandi star with rainbow pony beads on a white table. Showing the beadwork process with elastic cord and colorful beads scattered around. Warm natural lighting, artisan craft aesthetic. Focus on the handmade creative process.",
    filename: "about-hero.png"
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
  console.log("🎨 Generating hero images...\n");

  for (const img of heroImages) {
    await generateImage(img.prompt, img.filename);
    await new Promise(resolve => setTimeout(resolve, 3000));
  }

  console.log("\n✨ Done!");
}

main();
