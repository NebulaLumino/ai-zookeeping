"use client";

import { useState } from "react";

const ACCENT = "hsl(105, 70%, 40%)";

export default function ZookeepingPage() {
  const [species, setSpecies] = useState("");
  const [animalNames, setAnimalNames] = useState("");
  const [enclosureInfo, setEnclosureInfo] = useState("");
  const [dietaryNeeds, setDietaryNeeds] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ species, animalNames, enclosureInfo, dietaryNeeds, specialNotes }),
      });
      const data = await res.json();
      setOutput(data.output || "No response generated.");
    } catch {
      setOutput("Error generating response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ color: ACCENT }}>
            Zookeeping Task Scheduler
          </h1>
          <p className="text-gray-400">
            Generate daily care task schedules and animal welfare tracking for zoo animals.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
            Animal &amp; Enclosure Information
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Species</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition"
                  placeholder="e.g., African Elephant, Red Panda, Galapagos Tortoise..."
                  value={species}
                  onChange={(e) => setSpecies(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Animal Names / IDs</label>
                <input
                  type="text"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition"
                  placeholder="e.g., Zara (female), 2 males: Kamal & Tom..."
                  value={animalNames}
                  onChange={(e) => setAnimalNames(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Enclosure Information</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition resize-none"
                rows={3}
                placeholder="e.g., 2-acre savanna exhibit, heated indoor barn, pool area, climbing structures..."
                value={enclosureInfo}
                onChange={(e) => setEnclosureInfo(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Dietary Needs</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition resize-none"
                rows={2}
                placeholder="e.g., Herbivore, browse 60 lbs/day, browse tree twice weekly, vitamin supplements..."
                value={dietaryNeeds}
                onChange={(e) => setDietaryNeeds(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Special Notes / Health Conditions</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-emerald-500 transition resize-none"
                rows={2}
                placeholder="e.g., Senior animal, arthritic, pregnant, behavioral enrichment focus area..."
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: ACCENT }}
            >
              {loading ? "Generating Task Schedule..." : "Generate Daily Care Schedule"}
            </button>
          </form>
        </div>

        {output && (
          <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-4" style={{ color: ACCENT }}>
              Daily Care Task Schedule
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
              {output}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
