"use client";

import { addAppointment } from "@/services/appointments";
export default function WhatsAppPage() {

  async function confirmAppointment() {
  try {
    await addAppointment({
      patient: "Yassine El Amrani",
      phone: "+212600000000",
      appointment_date: "2026-07-30",
      appointment_time: "15:00",
      status: "Confirmé",
      language: "fr",
    });

    alert("✅ Rendez-vous enregistré dans Supabase");
  } catch (error) {
    console.error(error);
    alert("❌ Erreur lors de la création du rendez-vous");
  }
}

  return (
    <main className="min-h-screen bg-[#050816] text-white p-10">

      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          💬 WhatsApp IA Nexora
        </h1>

        <p className="text-gray-400 mt-2">
          Assistant intelligent pour vos patients
        </p>
      </div>


      <div className="max-w-3xl bg-white/5 border border-white/10 rounded-2xl p-6">

        <div className="space-y-6">

          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-gray-400 text-sm">
              Patient
            </p>

            <p className="mt-2">
              Salam, bghit ndir rendez-vous.
            </p>
          </div>


          <div className="bg-cyan-400/10 border border-cyan-400/30 rounded-xl p-4">
            <p className="text-cyan-300 text-sm">
              Nexora AI
            </p>

            <p className="mt-2">
              Wa alaykom salam 😊 
              J'ai des disponibilités mardi à 15h ou mercredi à 10h.
              Quelle heure vous convient ?
            </p>
          </div>


          <div className="bg-white/10 rounded-xl p-4">
            <p className="text-gray-400 text-sm">
              Patient
            </p>

            <p className="mt-2">
              Mardi 15h svp.
            </p>
          </div>


          <div className="bg-green-400/10 border border-green-400/30 rounded-xl p-4">
            <p className="text-green-300 text-sm">
              Nexora Action
            </p>

            <p className="mt-2">
              ✅ Rendez-vous créé automatiquement
            </p>
          </div>


        </div>

      </div>

    <button
  onClick={confirmAppointment}
  className="mt-6 bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold"
>
  Confirmer le rendez-vous
</button>
    </main>
  );
}