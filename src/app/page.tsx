import Link from "next/link";
import type { ReactNode } from "react";

import {
  CalendarDays,
  Users,
  MessageCircle,
  Bot,
  Settings,
  LayoutDashboard,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-white flex">

      {/* Sidebar */}
      <aside className="w-72 border-r border-white/10 p-6">

        <div className="mb-10">
          <h1 className="text-3xl font-bold">
            Nexora<span className="text-cyan-400">.</span>
          </h1>

          <p className="text-sm text-gray-400">
            Dental AI Platform
          </p>
        </div>


        <nav className="space-y-3">

          <MenuItem
            icon={<LayoutDashboard />}
            text="Dashboard"
            href="/"
          />

          <MenuItem
            icon={<CalendarDays />}
            text="Rendez-vous"
            href="/appointments"
          />

          <MenuItem
            icon={<Users />}
            text="Patients"
            href="/patients"
          />

          <MenuItem
            icon={<MessageCircle />}
            text="WhatsApp IA"
            href="/whatsapp"
          />

          <MenuItem
            icon={<Bot />}
            text="Assistant IA"
            href="/assistant"
          />

          <MenuItem
            icon={<Settings />}
            text="Paramètres"
            href="/settings"
          />

        </nav>

      </aside>



      {/* Main */}
      <section className="flex-1 p-10">

        <div className="flex justify-between items-center mb-10">

          <div>
            <h2 className="text-4xl font-bold">
              Bonjour Dr. Amine 👋
            </h2>

            <p className="text-gray-400 mt-2">
              Voici votre activité aujourd'hui.
            </p>
          </div>


          <div className="bg-cyan-400/10 border border-cyan-400/30 px-5 py-3 rounded-xl">
            🟢 IA Nexora Active
          </div>

        </div>



        {/* Cards */}
        <div className="grid grid-cols-3 gap-6">

          <DashboardCard
            title="Rendez-vous"
            value="12"
          />

          <DashboardCard
            title="Patients"
            value="248"
          />

          <DashboardCard
            title="Messages IA"
            value="36"
          />

        </div>



        {/* AI Panel */}
        <div className="mt-10 bg-white/5 border border-white/10 rounded-2xl p-6">

          <h3 className="text-xl font-semibold mb-4">
            🤖 Conversation WhatsApp IA
          </h3>


          <div className="space-y-3 text-gray-300">

            <p>
              Patient :
              <span className="text-white">
                {" "}Salam, bghit rendez-vous.
              </span>
            </p>


            <p>
              Nexora :
              <span className="text-cyan-300">
                {" "}Salam 😊 voici les disponibilités disponibles.
              </span>
            </p>

          </div>

        </div>


      </section>

    </main>
  );
}




function MenuItem({
  icon,
  text,
  href,
}: {
  icon: ReactNode;
  text: string;
  href: string;
}) {

  return (
    <Link
      href={href}
      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/10 cursor-pointer"
    >

      {icon}

      <span>
        {text}
      </span>

    </Link>
  );

}




function DashboardCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">

      <p className="text-gray-400">
        {title}
      </p>

      <p className="text-4xl font-bold mt-3">
        {value}
      </p>

    </div>
  );

}