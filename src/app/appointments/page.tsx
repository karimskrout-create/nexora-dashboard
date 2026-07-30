"use client";

import { useEffect, useState } from "react";
import { getAppointments } from "@/services/appointments";

export default function AppointmentsPage() {

  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    async function loadAppointments() {

      try {

        const data = await getAppointments();

        setAppointments(data || []);

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);

      }

    }


    loadAppointments();

  }, []);



  return (
    <main className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-4xl font-bold mb-2">
        📅 Rendez-vous
      </h1>

      <p className="text-gray-400 mb-10">
        Gestion intelligente des rendez-vous patients
      </p>



      {loading && (
        <p className="text-gray-400">
          Chargement des rendez-vous...
        </p>
      )}



      <div className="space-y-4">

        {appointments.map((appointment) => (

          <div
            key={appointment.id}
            className="bg-white/5 border border-white/10 rounded-2xl p-6 flex justify-between items-center"
          >

            <div>

              <h2 className="text-xl font-semibold">
                {appointment.patient}
              </h2>


              <p className="text-gray-400">
                {appointment.appointment_time} - {appointment.appointment_date}
              </p>

              <p className="text-gray-500 text-sm mt-1">
                {appointment.phone}
              </p>

            </div>



            <span className="px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/30">
              {appointment.status}
            </span>


          </div>

        ))}


        {!loading && appointments.length === 0 && (

          <p className="text-gray-400">
            Aucun rendez-vous pour le moment.
          </p>

        )}


      </div>


    </main>
  );
}