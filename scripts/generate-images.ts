import { GoogleGenAI, Modality } from "@google/genai";
import * as fs from "fs";
import * as path from "path";

const API_KEY = "AIzaSyATvwruQ8trIYD4MulKz14bYISty8G3cd4";

const products = [
  {
    id: "1",
    name: "3D Rainbow Star",
    prompt: "A beautiful handmade 3D Kandi star made of colorful pony beads in rainbow colors (red, orange, yellow, green, blue, purple). The star has 12 points and is about 6 inches across. Photographed on a clean white background with soft lighting. The beads are shiny plastic pony beads strung together in an intricate geometric 3D pattern.",
    filename: "rainbow-star.jpg"
  },
  {
    id: "2",
    name: "Galaxy Glow Star",
    prompt: "A handmade 3D Kandi star made of purple and blue pony beads with white glow-in-the-dark accent beads. 8-point geometric star design, about 5 inches across. The beads create a galaxy/cosmic color pattern. Photographed on white background with studio lighting showing the intricate bead work.",
    filename: "galaxy-star.jpg"
  },
  {
    id: "3",
    name: "Sunset X-Base Cuff",
    prompt: "A wide Kandi cuff bracelet made of orange, pink, and yellow pony beads in an X-base weave pattern. The cuff is about 6 rows wide and shows the intricate crossing pattern typical of Kandi cuffs. Photographed flat on white background showing the colorful sunset gradient colors.",
    filename: "sunset-cuff.jpg"
  },
  {
    id: "4",
    name: "PLUR Single Bracelet",
    prompt: "A simple single-strand Kandi bracelet made of blue, teal, and white pony beads spelling out 'PLUR' with letter beads. Classic rave trading bracelet style. Photographed on white background showing the stretchy elastic cord and colorful plastic beads.",
    filename: "plur-bracelet.jpg"
  },
  {
    id: "5",
    name: "UV Reactive Star",
    prompt: "A 3D Kandi star made of bright neon pink, neon green, and neon yellow pony beads. UV-reactive colors that glow under blacklight. 6-point star design about 4 inches across. Photographed on white background with vibrant neon colors visible.",
    filename: "uv-star.jpg"
  },
  {
    id: "6",
    name: "Pastel Dream Cuff",
    prompt: "A wide Kandi cuff bracelet in soft pastel pink, baby blue, and white pony beads. 8 rows wide with a heart pattern woven into the design. Photographed on white background showing the delicate pastel colors and detailed bead work.",
    filename: "pastel-cuff.jpg"
  },
  {
    id: "7",
    name: "Rainbow Singles Set",
    prompt: "A set of 5 single-strand Kandi bracelets in rainbow colors. Each bracelet is made of different colored pony beads - red, orange, yellow, green, blue, purple. Laid out together on white background showing the variety of colors.",
    filename: "rainbow-set.jpg"
  },
  {
    id: "8",
    name: "Monochrome Star",
    prompt: "An elegant 3D Kandi star made of black, clear/transparent, and silver metallic pony beads. 8-point star design about 5 inches across. Sophisticated monochrome color scheme. Photographed on white background with good lighting showing the bead details.",
    filename: "monochrome-star.jpg"
  }
];

async function generateImage(prompt: string, filename: string) {
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  console.log(`Generating: ${filename}...`);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp-image-generation",
      contents: prompt,
      config: {
        responseModalities: [Modality.TEXT, Modality.IMAGE],
      },
    });

    if (response.candidates && response.candidates[0].content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const imageData = part.inlineData.data;
          const buffer = Buffer.from(imageData, "base64");
          const outputPath = path.join(__dirname, "../public/images", filename);

          // Ensure directory exists
          fs.mkdirSync(path.dirname(outputPath), { recursive: true });
          fs.writeFileSync(outputPath, buffer);

          console.log(`✓ Saved: ${outputPath}`);
          return true;
        }
      }
    }
    console.log(`✗ No image generated for ${filename}`);
    return false;
  } catch (error) {
    console.error(`✗ Error generating ${filename}:`, error);
    return false;
  }
}

async function main() {
  console.log("🎨 Generating Kandi product images...\n");

  for (const product of products) {
    await generateImage(product.prompt, product.filename);
    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  console.log("\n✨ Done!");
}

main();
