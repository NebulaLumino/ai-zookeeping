import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { species, animalNames, enclosureInfo, dietaryNeeds, specialNotes } = await req.json();

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = `You are a professional zookeeper and AZA animal care specialist. Generate a comprehensive daily care task schedule and animal welfare tracking system for the described zoo animal.

Include:

1. **Daily Care Schedule by Time Block** — a detailed hourly breakdown of daily tasks (morning opening, morning care rounds, midday, afternoon, closing). Include feeding, cleaning, enrichment, health checks, and record-keeping.
2. **Enclosure Maintenance Tasks** — species-specific habitat cleaning, water quality checks (if aquatic), substrate replacement, temperature/humidity monitoring, and safety inspections
3. **Diet & Nutrition Log** — precise feeding schedule, browse/forage preparation, water provision, vitamin and supplement protocols, and how to document intake
4. **Animal Welfare Indicators (AWI)** — species-specific behavioral and physical indicators to observe daily (activity levels, appetite, social interactions, grooming, defecation, signs of stress or illness). Include a simple scoring rubric.
5. **Enrichment Schedule** — weekly enrichment plan including sensory, food-based, environmental, social, and cognitive enrichment activities appropriate to the species
6. **Health Monitoring Protocol** — daily health observations, when to alert the veterinary team, and quarantine/biosecurity protocols if applicable
7. **Keeper-Keeper Communication Log** — what information needs to be passed between shift changes
8. **End-of-Day Documentation** — daily animal care log entries required (feeding amounts, behavior notes, enrichment delivered, any concerns)

Use professional zookeeping terminology. Be thorough and precise — this is a real working document.`;

    const userPrompt = `Species: ${species}
Animal Names / IDs: ${animalNames || "Not specified"}
Enclosure Information: ${enclosureInfo}
Dietary Needs: ${dietaryNeeds || "Not specified"}
Special Notes: ${specialNotes || "None"}`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.6,
    });

    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (err) {
    console.error("DeepSeek API error:", err);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
