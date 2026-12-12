"use client";

import Link from "next/link";
import { useState } from "react";
import { SosSheet } from "@/components/Sos";
import { ChatInbox } from "@/components/Chat";
import { PLACES } from "@/data/places";
import type { User } from "@/lib/auth";
import { activeTrip, allBookings, setStatus, tickets, useStore } from "@/lib/demoStore";
import { useFavourites } from "@/lib/favourites";
import { PlaceCard } from "@/components/PlaceCard";
import { Block, BookingRow, Empty, Stat, btnGhost, useTx } from "./parts";
import { NewTicket, TicketList } from "./Tickets";
import { TrackToggle } from "@/components/Track";

export function GuestPanel({ me }: { me: User }) {
  const { tx } = useTx();
  useStore();
  const mine = allBookings().filter((b) => b.userId === me.id || (me.phone && b.phone === me.phone));
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = mine.filter((b) => (b.date ?? "") >= today && (b.status === "new" || b.status === "confirmed"));
  const myTickets = tickets().filter((t) => t.userId === me.id);
  const fav = useFavourites();
  const saved = PLACES.filter((p) => fav.has(p.slug));
  const trip = activeTrip(me.id, me.phone);
  const [sos, setSos] = useState(false);

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label={tx("Всего броней", "Bookings")} value={mine.length} />
        <Stat label={tx("Предстоящие", "Upcoming")} value={upcoming.length} gold />
        <Stat label={tx("В избранном", "Saved")} value={saved.length} />
        <Stat label={tx("Обращения", "Requests")} value={myTickets.length} />
      </div>

      <section className="flex flex-col gap-4 rounded-[24px] bg-[#C8102E] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7">
        <div className="min-w-0">
          <span className="eyebrow eyebrow-light">{trip ? tx("Вы в поездке", "You're on a trip") : tx("Безопасность", "Safety")}</span>
          <h2 className="display m-0 mt-1.5 text-[22px] text-white">{trip ? trip.title : tx("Кнопка SOS всегда под рукой", "SOS is always at hand")}</h2>
          <p className="m-0 mt-1.5 text-[14px] leading-relaxed text-white/65">
            {tx("Одно нажатие — куратор и хозяин получат ваши координаты. Здесь же звонок куратору и номера 112, 103, 102, 101.", "One tap sends your location to the curator and host. Plus a call to your curator and 112, 103, 102, 101.")}
          </p>
        </div>
        <button type="button" onClick={() => setSos(true)} className="h-14 flex-none cursor-pointer rounded-full border-[3px] border-white bg-[#D7261E] px-7 text-[16px] font-extrabold tracking-[0.04em] text-white shadow-[0_10px_28px_rgba(215,38,30,.45)]">
          SOS
        </button>
      </section>
      {sos && <SosSheet me={me} trip={trip} onClose={() => setSos(false)} />}
      <TrackToggle />

      <Block title={tx("Мои поездки", "My trips")} right={<Link href="/stays/" className={btnGhost}>{tx("Найти жильё", "Find a stay")}</Link>}>
        {mine.length ? (
          <ul className="m-0 grid list-none gap-3 p-0">
            {mine.map((b) => (
              <BookingRow
                key={b.code}
                b={b}
                showGuest={false}
                actions={
                  b.status === "new" || b.status === "confirmed" ? (
                    <button type="button" onClick={() => setStatus(b.code, "cancelled")} className={btnGhost}>{tx("Отменить", "Cancel")}</button>
                  ) : b.status === "done" ? (
                    <Link href={`/place/${b.slug}/`} className={btnGhost}>{tx("Открыть место", "Open place")}</Link>
                  ) : undefined
                }
              />
            ))}
          </ul>
        ) : (
          <Empty>{tx("Броней пока нет. Выберите юрту — бронь появится здесь.", "No bookings yet. Pick a yurt and it will show up here.")}</Empty>
        )}
      </Block>

      <Block title={tx("Сообщения хозяевам", "Messages with hosts")}>
        <ChatInbox me={me} side="guest" />
      </Block>

      <Block title={tx("Помощь куратора", "Curator support")}>
        <p className="m-0 mb-4 text-[14.5px] leading-relaxed text-fg-muted">
          {tx("За каждой семьёй закреплён куратор. Он поможет с дорогой, едой, связью и любыми вопросами до и во время поездки.", "Every family has a curator who helps with the road, food, signal and any question before and during the trip.")}
        </p>
        <NewTicket me={me} places={mine.map((b) => b.slug)} />
        <div className="mt-5"><TicketList list={myTickets} me={me} side="guest" /></div>
      </Block>

      {saved.length > 0 && (
        <Block title={tx("Избранное", "Saved places")}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((p) => <PlaceCard key={p.slug} place={p} />)}
          </div>
        </Block>
      )}
    </div>
  );
}
