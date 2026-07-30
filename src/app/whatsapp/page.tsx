"use client";

import { useState } from "react";

type Message = {
  role: "patient" | "assistant";
  text: string;
};

export default function WhatsAppPage() {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Salam 😊 Bienvenue chez Nexora. Comment puis-je vous aider ?",
    },
  ]);

  const [loading, setLoading] = useState(false);


  async function sendMessage() {

    if (!message.trim()) return;


    const updatedHistory: Message[] = [
      ...messages,
      {
        role: "patient",
        text: message,
      },
    ];


    setMessages(updatedHistory);
    setMessage("");
    setLoading(true);


    try {

      const res = await fetch("/api/ia", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          history: updatedHistory,
        }),
      });


      const data = await res.json();


      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || "Je n'ai pas compris votre demande.",
        },
      ]);


    } catch (error) {

      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Une erreur est survenue.",
        },
      ]);

    } finally {

      setLoading(false);

    }
  }


  return (
    <main className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-4xl font-bold mb-2">
        💬 WhatsApp IA Nexora
      </h1>


      <p className="text-gray-400 mb-10">
        Assistant intelligent pour vos patients
      </p>


      <div className="max-w-3xl space-y-4">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={
              msg.role === "patient"
                ? "bg-white/10 rounded-xl p-4"
                : "bg-cyan-400/10 border border-cyan-400/30 rounded-xl p-4"
            }
          >

            <p className="text-sm text-gray-400">
              {msg.role === "patient"
                ? "Patient"
                : "Nexora AI"}
            </p>


            <p className="mt-2">
              {msg.text}
            </p>

          </div>

        ))}


        {loading && (
          <div className="text-cyan-300">
            Nexora réfléchit...
          </div>
        )}

      </div>


      <div className="mt-8 flex gap-3 max-w-3xl">

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Écrire un message patient..."
          className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-3"
        />


        <button
          onClick={sendMessage}
          className="bg-cyan-400 text-black px-6 rounded-xl font-semibold"
        >
          Envoyer
        </button>

      </div>

    </main>
  );
}