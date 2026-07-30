"use client";

import { useState } from "react";

type Message = {
  role: "patient" | "assistant";
  text: string;
};

export default function TestIA() {

  const [history, setHistory] = useState<Message[]>([
    {
      role: "assistant",
      text: "Salam 😊 Comment puis-je vous aider ?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);


  async function sendMessage() {

    if (!input.trim()) return;

    const newHistory: Message[] = [
      ...history,
      {
        role: "patient",
        text: input,
      },
    ];

    setHistory(newHistory);
    setInput("");
    setLoading(true);


    const res = await fetch("/api/ia", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        history: newHistory,
      }),
    });


    const data = await res.json();

    console.log("REPONSE IA :", data);


    setHistory([
      ...newHistory,
      {
        role: "assistant",
        text: data.reply || "Erreur IA",
      },
    ]);


    setLoading(false);
  }


  return (
    <main className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-4xl font-bold mb-8">
        🤖 Nexora AI Assistant
      </h1>


      <div className="space-y-4 mb-8">

        {history.map((msg, index) => (
          <div
            key={index}
            className={
              msg.role === "patient"
                ? "bg-white/10 p-4 rounded-xl"
                : "bg-cyan-400/10 border border-cyan-400/30 p-4 rounded-xl"
            }
          >

            <strong>
              {msg.role === "patient"
                ? "Patient"
                : "Nexora AI"}
              :
            </strong>

            <p className="mt-2">
              {msg.text}
            </p>

          </div>
        ))}

      </div>


      {loading && (
        <p>
          Nexora réfléchit...
        </p>
      )}


      <div className="flex gap-3">

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Écrire un message..."
          className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3"
        />


        <button
          onClick={sendMessage}
          className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold"
        >
          Envoyer
        </button>

      </div>

    </main>
  );
}