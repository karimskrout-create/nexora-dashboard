export type Appointment = {
  id: number;
  patient: string;
  phone: string;
  time: string;
  date: string;
  status: string;
};

const STORAGE_KEY = "nexoraAppointments";


export function getAppointments(): Appointment[] {

  if (typeof window === "undefined") {
    return [];
  }


  const data = localStorage.getItem(STORAGE_KEY);


  if (!data) {
    return [
      {
        id: 1,
        patient: "Ahmed Benali",
        phone: "+212600000000",
        time: "09:00",
        date: "2026-07-30",
        status: "Confirmé",
      },
      {
        id: 2,
        patient: "Sara Amrani",
        phone: "+212611111111",
        time: "10:30",
        date: "2026-07-30",
        status: "En attente",
      },
    ];
  }


  return JSON.parse(data);
}



export function addAppointment(
  appointment: Appointment
) {

  const currentAppointments = getAppointments();


  const updatedAppointments = [
    ...currentAppointments,
    appointment,
  ];


  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedAppointments)
  );

}