import React, { useState, useEffect } from "react";

const items = [
  {
    category: "Dates, Inventory & Hosting Confidence",
    fields: [
      "Exact event dates available & holdable",
      "Hold policy clarity",
      "Room block fits pattern",
      "Suites / VIP availability",
      "Overflow options",
    ],
  },
  {
    category: "Guest Experience / Wow Factor",
    fields: [
      "Arrival & first impression",
      "Guestroom quality",
      "Noise / HVAC / lighting / outlets",
      "Views & location",
      "Service culture",
      "Amenities relevance",
    ],
  },
  {
    category: "Meeting & Event Flow",
    fields: [
      "Flow between event elements",
      "Distance / bottlenecks / ADA",
      "General session room quality",
      "Breakout room quality",
      "Outdoor venue suitability",
      "Weather contingency",
    ],
  },
  {
    category: "Food & Beverage Quality",
    fields: [
      "Food quality",
      "Menu flexibility",
      "Service execution",
      "F&B minimum realism",
      "Clarity on minimum",
    ],
  },
  {
    category: "AV, Internet & Production",
    fields: [
      "In-house AV confidence",
      "WiFi reliability",
      "Power logistics",
      "Recording policies",
    ],
  },
  {
    category: "Contract & Financial Risk",
    fields: [
      "Attrition terms",
      "Cancellation protections",
      "Deposit schedule",
      "Resort fee certainty",
      "Comp policy",
      "Ancillary fees",
    ],
  },
  {
    category: "Safety & Compliance",
    fields: [
      "Security posture",
      "Medical readiness",
      "Food safety",
      "Data privacy",
    ],
  },
  {
    category: "Destination Logistics",
    fields: [
      "Airport access",
      "Walkability",
      "Weather risk",
      "Activity capacity",
    ],
  },
  {
    category: "People Factor",
    fields: [
      "Sales team confidence",
      "Conference services leadership",
      "Culinary leadership",
      "AV partner engagement",
      "Relevant experience",
    ],
  },
];

const scoresList = [1, 2, 3, 4, 5];

export default function App() {
  const [scores, setScores] = useState({});
  const [page, setPage] = useState(0);
  const [properties, setProperties] = useState(["Property 1", "Property 2"]);

  useEffect(() => {
    const saved = localStorage.getItem("siteScores");
    if (saved) setScores(JSON.parse(saved));

    const savedProps = localStorage.getItem("siteProperties");
    if (savedProps) setProperties(JSON.parse(savedProps));
  }, []);

  useEffect(() => {
    localStorage.setItem("siteScores", JSON.stringify(scores));
  }, [scores]);

  useEffect(() => {
    localStorage.setItem("siteProperties", JSON.stringify(properties));
  }, [properties]);

  const handleScore = (item, property, value) => {
    setScores((prev) => ({ ...prev, [`${item}-${property}`]: value }));
  };

  const totalForProperty = (property) => {
    return items.reduce(
      (total, section) =>
        total +
        section.fields.reduce(
          (sum, field) => sum + (scores[`${field}-${property}`] || 0),
          0
        ),
      0
    );
  };

  const exportCSV = () => {
    let rows = [["Category", "Item", ...properties]];

    items.forEach((section) => {
      section.fields.forEach((field) => {
        rows.push([
          section.category,
          field,
          ...properties.map((p) => scores[`${field}-${p}`] || 0),
        ]);
      });
    });

    rows.push(["TOTAL", "", ...properties.map((p) => totalForProperty(p))]);

    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv]);
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "property_scores.csv";
    a.click();
  };

  const updatePropertyName = (index, value) => {
    const newProps = [...properties];
    newProps[index] = value || `Property ${index + 1}`;
    setProperties(newProps);
  };

  const currentProperty = properties[page];

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white p-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-purple-700 mb-1">
          Property Scorecard
        </h1>

        <p className="text-sm text-purple-500 mb-4">
          Offline ready • Auto-saving
        </p>

        <div className="space-y-2 mb-5">
          {properties.map((p, i) => (
            <input
              key={i}
              defaultValue={p}
              onBlur={(e) => updatePropertyName(i, e.target.value)}
              className="w-full p-3 rounded-2xl border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none"
              placeholder={`Property ${i + 1} Name`}
            />
          ))}
        </div>

        <div className="flex gap-2 mb-6">
          {properties.map((p, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`flex-1 p-3 rounded-2xl text-sm font-medium transition ${
                i === page
                  ? "bg-purple-600 text-white shadow-md"
                  : "bg-white border border-purple-200 text-purple-600"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {items.map((section) => (
          <div
            key={section.category}
            className="mb-5 bg-white p-4 rounded-2xl shadow-sm border border-purple-100"
          >
            <h2 className="font-semibold text-purple-700 mb-3">
              {section.category}
            </h2>

            <div className="space-y-3">
              {section.fields.map((field) => (
                <div key={field} className="flex flex-col gap-1">
                  <div className="text-sm text-gray-700">{field}</div>

                  <div className="flex justify-between bg-purple-50 p-2 rounded-xl border border-purple-100">
                    {scoresList.map((n) => (
                      <label
                        key={n}
                        className="flex flex-col items-center text-xs text-purple-700"
                      >
                        <input
                          type="radio"
                          name={`${field}-${currentProperty}`}
                          value={n}
                          checked={scores[`${field}-${currentProperty}`] === n}
                          onChange={() =>
                            handleScore(field, currentProperty, n)
                          }
                          className="accent-purple-600"
                        />
                        {n}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="bg-white p-4 rounded-2xl shadow border border-purple-100 mb-4">
          <div className="font-semibold text-purple-700 mb-2">Totals</div>

          {properties.map((p, i) => (
            <div key={i} className="flex justify-between text-sm py-1">
              <span>{p}</span>
              <span className="font-semibold text-purple-700">
                {totalForProperty(p)}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={exportCSV}
          className="w-full bg-purple-600 hover:bg-purple-700 transition text-white p-3 rounded-2xl font-medium shadow"
        >
          Export Results
        </button>
      </div>
    </div>
  );
}
