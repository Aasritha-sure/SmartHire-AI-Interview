"use client";

import { useState } from "react";

export default function CreateInterviewPage() {
  const [role, setRole] = useState("");
  const [level, setLevel] = useState("");
  const [techstack, setTechstack] = useState("");
  const [type, setType] = useState("Technical");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!role || !level || !techstack) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/vapi/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          role,
          level,
          techstack,
          type,
          amount: 10,
          userid: "test-user",
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Interview Created Successfully!");

        setRole("");
        setLevel("");
        setTechstack("");
        setType("Technical");
      } else {
        alert("Failed to create interview");
        console.log(data);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center px-4">
      <div className="w-full max-w-2xl bg-[#111827] p-8 rounded-2xl shadow-xl">

        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          Create Interview
        </h1>

        <div className="space-y-5">

          {/* Role */}
          <input
            type="text"
            placeholder="Enter the role(python,java,frontend developer,full stack,backend,etc)"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-4 rounded-lg border border-gray-600 bg-gray-900 text-white placeholder-gray-400"
          />

          {/* Experience */}
          <input
            type="text"
            placeholder="Enter experience level (Junior / Mid / Senior)"
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full p-4 rounded-lg border border-gray-600 bg-gray-900 text-white placeholder-gray-400"
          />

          {/* Tech Stack */}
          <input
            type="text"
            placeholder="Enter tech stack (React, Node.js, MongoDB,mysql,none)"
            value={techstack}
            onChange={(e) => setTechstack(e.target.value)}
            className="w-full p-4 rounded-lg border border-gray-600 bg-gray-900 text-white placeholder-gray-400"
          />

          {/* Type */}
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-4 rounded-lg border border-gray-600 bg-gray-900 text-white"
          >
            <option value="Technical">Technical</option>
            <option value="Behavioral">Behavioral</option>
            <option value="Mixed">Mixed</option>
          </select>

          {/* Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-lg transition"
          >
            {loading ? "Generating..." : "Generate Interview"}
          </button>
        </div>
      </div>
    </div>
  );
}