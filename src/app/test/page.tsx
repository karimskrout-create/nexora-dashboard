"use client";

import { useEffect, useState } from "react";
import { getAppointments } from "@/services/appointments";

export default function TestPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await getAppointments();
        setAppointments(data ?? []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  return (
    <main className="min-h-screen bg-[#050816] text-white p-10">
      <h1 className="text-3xl font-bold mb-6">
        Test Supabase
      </h1>

      {loading ? (
        <p>Chargement...</p>
      ) : (
        <pre>{JSON.stringify(appointments, null, 2)}</pre>
      )}
    </main>
  );
}