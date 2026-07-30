import { supabase } from "@/lib/supabase";

export async function getAppointments() {
  const { data, error } = await supabase
    .from("appointments")
    .select("*")
    .order("appointment_date", { ascending: true });

  if (error) throw error;

  return data;
}

export async function addAppointment(appointment: {
  patient: string;
  phone: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  language: string;
}) {
  const { data, error } = await supabase
    .from("appointments")
    .insert([appointment])
    .select();

  if (error) throw error;

  return data;
}
