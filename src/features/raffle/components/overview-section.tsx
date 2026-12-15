import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift, Ticket, Trophy, Users } from "lucide-react";
import type { DashboardData } from "../types";

export function OverviewSection({ data }: { data: DashboardData }) {
  const stats = [
    {
      label: "Guest entries",
      value: data.entries.length,
      href: "/entries",
      icon: Users,
    },
    {
      label: "Eligible tickets",
      value: data.eligible,
      href: "/draw",
      icon: Ticket,
    },
    {
      label: "Prizes awarded",
      value: data.draws.length,
      href: "/winners",
      icon: Trophy,
    },
  ];
  const pending = data.draws.find((draw) => !draw.revealed);

  return (
    <section className="section" id="overview">
      <div className="event-cover">
        <Image
          src="/wedding-portrait.jpeg"
          alt=""
          width={3886}
          height={5440}
          sizes="(max-width: 720px) 100vw, 40vw"
          preload
        />
        <div>
          <p className="eyebrow">Wedding overview</p>
          <h1>{data.settings.names}</h1>
          {data.settings.date && (
            <p className="event-date">{data.settings.date}</p>
          )}
          <Link href="/draw">
            {pending ? "Continue live draw" : "Open live draw"}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
      <div className="stats">
        {stats.map(({ label, value, href, icon: Icon }) => (
          <Link key={href} href={href} className="stat">
            <Icon size={21} strokeWidth={1.6} aria-hidden />
            <span className="number">{value}</span>
            <span>{label}</span>
            <ArrowRight size={16} aria-hidden />
          </Link>
        ))}
      </div>
      <div className="desk-links">
        <Link href="/prizes">
          <Gift size={20} aria-hidden />
          Manage prizes
          <ArrowRight size={16} aria-hidden />
        </Link>
        <Link href="/settings">
          <Ticket size={20} aria-hidden />
          Raffle settings
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
