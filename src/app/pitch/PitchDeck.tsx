"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FACTS, SCENARIO, SOURCES, VISITORS } from "@/data/pitch";
import { Photo, hasPhoto } from "@/components/Photo";
import { Medallion, Motif, OrnamentBand, ZigzagBand } from "@/components/ethno";
import { Icon } from "@/components/ui";

/**
 * Питч-дек прямо на сайте.
 *
 * Слайды листаются стрелками, пальцем и кнопками. Печать в PDF —
 * обычная печать страницы: каждый слайд уходит на свою страницу.
 */
export function PitchDeck() {
  const [i, setI] = useState(0);
  const touch = useRef<number | null>(null);
  const total = SLIDES.length;

  const go = useCallback((n: number) => setI((c) => Math.min(total - 1, Math.max(0, c + n))), [total]);

  // на время показа прячем шапку, подвал и нижние вкладки сайта
  useEffect(() => {
    document.body.classList.add("is-pitch");
    return () => document.body.classList.remove("is-pitch");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(1); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); go(-1); }
      if (e.key === "Home") setI(0);
      if (e.key === "End") setI(total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, total]);

  const Slide = SLIDES[i];

  return (
    <div className="pitch-root">
      <div
        className="pitch-stage"
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touch.current = null;
        }}
      >
        <div key={i} className="pitch-slide">
          <Slide />
        </div>
      </div>

      {/* управление */}
      <div className="pitch-bar">
        <button type="button" onClick={() => go(-1)} disabled={i === 0} aria-label="Назад" className="pitch-btn">
          <Icon name="back" size={18} strokeWidth={2} />
        </button>
        <div className="pitch-dots">
          {SLIDES.map((_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => setI(n)}
              aria-label={`Слайд ${n + 1}`}
              className={`pitch-dot ${n === i ? "is-on" : ""}`}
            />
          ))}
        </div>
        <span className="pitch-num">{i + 1} / {total}</span>
        <button type="button" onClick={() => go(1)} disabled={i === total - 1} aria-label="Вперёд" className="pitch-btn">
          <Icon name="arrow" size={18} strokeWidth={2} />
        </button>
        <button type="button" onClick={() => window.print()} className="pitch-btn pitch-print" aria-label="Печать">
          PDF
        </button>
      </div>

      {/* при печати уходят все слайды подряд */}
      <div className="pitch-print-only">
        {SLIDES.map((S, n) => (
          <div key={n} className="pitch-slide pitch-page">
            <S />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Слайды
 * ------------------------------------------------------------------ */

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="pitch-eyebrow">{children}</span>
);

const Src = ({ k }: { k: keyof typeof SOURCES }) => (
  <a href={SOURCES[k].url} target="_blank" rel="noreferrer noopener" className="pitch-src">
    {SOURCES[k].label}
  </a>
);

/** 1. Титул */
function Title() {
  return (
    <div className="pitch-cover">
      {hasPhoto("hero") && (
        <Photo name="hero" alt="" priority sizes="100vw" className="pitch-cover-img" />
      )}
      <div className="pitch-cover-text">
        <Medallion id="pitch-med" size={92} color="#F8C98A" />
        <h1 className="display pitch-h1">Конок</h1>
        <p className="pitch-lead">Юрты и гостевые дома Кыргызстана — в одном месте, на языке гостя</p>
        <p className="pitch-kg">«Конок келсе — кут келет»<span>Придёт гость — придёт достаток</span></p>
      </div>
    </div>
  );
}

/** 2. Задача страны */
function Economy() {
  return (
    <div className="pitch-body">
      <Eyebrow>Задача страны</Eyebrow>
      <h2 className="display pitch-h2">Туризм — экспорт, который не нужно вывозить</h2>
      <div className="pitch-grid-3">
        <Stat big={`${FACTS.gdpShare2025} %`} label="доля туризма в ВВП, 2025" />
        <Stat big={`${FACTS.gdpTarget2030} %`} label="цель правительства к 2030" accent />
        <Stat big={`$${FACTS.revenue2025.toFixed(2)} млрд`} label="доход от гостей за 2025" />
      </div>
      <p className="pitch-p">
        Чтобы дойти до семи процентов, не нужен новый завод. Нужно, чтобы те, кто уже
        приезжает, оставались дольше и тратили в сёлах, а не только на Иссык-Куле.
      </p>
      <p className="pitch-sources"><Src k="share" /> · <Src k="target" /> · <Src k="revenue" /></p>
    </div>
  );
}

/** 3. Турпоток */
function Growth() {
  const vals = VISITORS.filter((v) => v.value !== null) as { year: number; value: number }[];
  const max = 6;
  return (
    <div className="pitch-body">
      <Eyebrow>Спрос уже есть</Eyebrow>
      <h2 className="display pitch-h2">Турпоток вырос в 11 раз за пять лет</h2>
      <div className="pitch-chart">
        {vals.map((v) => (
          <div key={v.year} className="pitch-bar-col">
            <span className="pitch-bar-val">{v.value.toFixed(2).replace(".", ",")}</span>
            <div className="pitch-bar-track">
              <div
                className="pitch-bar-fill"
                style={{ height: `${(v.value / max) * 100}%`, background: v.year === 2025 ? "#D97724" : "#147D73" }}
              />
            </div>
            <span className="pitch-bar-year">{v.year}</span>
          </div>
        ))}
      </div>
      <p className="pitch-p">
        Млн человек, посетивших организации туризма. За 2025 год рост на {FACTS.growth2025} %.
        Пересечений границы — больше {FACTS.borderCrossings2025} млн.
      </p>
      <p className="pitch-sources"><Src k="stat" /> · <Src k="kabar" /> · 2019 год в открытых публикациях не нашли</p>
    </div>
  );
}

/** 4. Проблема */
function Problem() {
  return (
    <div className="pitch-body">
      <Eyebrow>Где затык</Eyebrow>
      <h2 className="display pitch-h2">Ехать есть куда. Найти и забронировать — нельзя</h2>
      <ul className="pitch-list">
        <li>
          <b>{FACTS.issykShare} %</b> всех туристов 2025 года — один Иссык-Куль.
          Шесть областей остаются в стороне.
        </li>
        <li>
          <b>{FACTS.unorganized2025} млн</b> человек ночуют в гостевых домах и юртах — треть
          всего потока. У этого сектора нет ни сайта, ни брони, ни английского.
        </li>
        <li>
          У семьи в Сон-Куле есть юрта, печка и лошади. Нет витрины: турист из Берлина
          физически не может её найти.
        </li>
      </ul>
      <p className="pitch-sources"><Src k="kabar" /> · <Src k="share" /></p>
    </div>
  );
}

/** 5. Решение */
function Solution() {
  return (
    <div className="pitch-body">
      <Eyebrow>Решение</Eyebrow>
      <h2 className="display pitch-h2">Конок — витрина, которая превращает юрту в продукт</h2>
      <div className="pitch-grid-3">
        <Card n="01" t="Найти" d="Карта по семи областям: нажал на область — увидел, что там есть." />
        <Card n="02" t="Понять" d="Честно: где туалет, как помыться, ловит ли связь, доедет ли машина." />
        <Card n="03" t="Забронировать" d="Заявка уходит семье в мессенджер на кыргызском. Ответ за два часа." />
      </div>
      <p className="pitch-p">
        Никаких инвестиций в стройку. Юрта уже стоит, семья уже готова принять — не хватало
        только доступа.
      </p>
    </div>
  );
}

/** 6. Что уже работает */
function Live() {
  return (
    <div className="pitch-body">
      <Eyebrow>Уже работает</Eyebrow>
      <h2 className="display pitch-h2">Не макет — работающий сайт</h2>
      <div className="pitch-grid-4">
        <Stat big="76" label="мест на карте" />
        <Stat big="7" label="областей, каждая со своим разделом" />
        <Stat big="14" label="рассказов о местах и блюдах" />
        <Stat big="4" label="языка, включая кыргызский" />
      </div>
      <ul className="pitch-list pitch-list-tight">
        <li>Работает без интернета: однажды открыл — дальше листается в горах.</li>
        <li>Открывается на телефоне и ноутбуке одинаково.</li>
        <li>Оплата картой, деньги уходят семье после заезда.</li>
      </ul>
    </div>
  );
}

/** 7. Экономика проекта */
function Money() {
  return (
    <div className="pitch-body">
      <Eyebrow>Что это даёт экономике</Eyebrow>
      <h2 className="display pitch-h2">Одна дополнительная ночь = ${SCENARIO.addedMillions} млн в сёлах</h2>
      <div className="pitch-calc">
        <div><span>{SCENARIO.guests} млн</span><p>уже ночуют в гостевых домах и юртах</p></div>
        <div className="pitch-calc-op">×</div>
        <div><span>+{SCENARIO.extraNights} ночь</span><p>поездку проще спланировать — едут дальше</p></div>
        <div className="pitch-calc-op">×</div>
        <div><span>${SCENARIO.pricePerNight}</span><p>средняя цена ночи на сайте</p></div>
        <div className="pitch-calc-op">=</div>
        <div className="pitch-calc-res"><span>${SCENARIO.addedMillions} млн</span><p>в год, и эти деньги остаются в селе</p></div>
      </div>
      <p className="pitch-p pitch-warn">
        Это сценарий с названными допущениями, а не прогноз. Проверяемая часть — числа
        слева: они из отчётов Нацстаткома.
      </p>
      <p className="pitch-sources"><Src k="kabar" /></p>
    </div>
  );
}

/** 8. Куда уходят деньги */
function Flow() {
  return (
    <div className="pitch-body">
      <Eyebrow>Почему это важнее, чем отель</Eyebrow>
      <h2 className="display pitch-h2">Деньги остаются там, где их мало</h2>
      <div className="pitch-two">
        <div className="pitch-col">
          <h3 className="serif pitch-h3">Крупный отель</h3>
          <ul className="pitch-list pitch-list-tight">
            <li>Нужны инвестиции и годы стройки</li>
            <li>Прибыль уходит владельцу в столицу</li>
            <li>Работает три месяца в году</li>
          </ul>
        </div>
        <div className="pitch-col pitch-col-on">
          <h3 className="serif pitch-h3">Семья с юртой</h3>
          <ul className="pitch-list pitch-list-tight">
            <li>Юрта уже есть — вложений ноль</li>
            <li>88 % платежа остаётся семье в селе</li>
            <li>Доход там, где нет другой работы</li>
          </ul>
        </div>
      </div>
      <p className="pitch-p">
        Турист платит за ночь в юрте — и это экспорт: валюта приходит в страну, а товар
        никуда не вывозится.
      </p>
    </div>
  );
}

/** 9. Призыв */
function End() {
  return (
    <div className="pitch-body pitch-end">
      <Motif name="kochkor" size={64} className="pitch-end-motif" />
      <h2 className="display pitch-h2">Один сайт между гостем и семьёй</h2>
      <p className="pitch-lead">
        Чтобы турист из Берлина нашёл юрту в Сон-Куле за две минуты — и доехал.
      </p>
      <p className="pitch-url">das-collab999.github.io/konok</p>
      <div className="pitch-cta">
        <Link href="/" className="pill pill-solid">Открыть сайт</Link>
        <Link href="/map/" className="pill pill-ghost">Карта областей</Link>
      </div>
    </div>
  );
}

function Stat({ big, label, accent }: { big: string; label: string; accent?: boolean }) {
  return (
    <div className={`pitch-stat ${accent ? "is-accent" : ""}`}>
      <span className="pitch-stat-big">{big}</span>
      <span className="pitch-stat-label">{label}</span>
    </div>
  );
}

function Card({ n, t, d }: { n: string; t: string; d: string }) {
  return (
    <div className="pitch-card">
      <span className="pitch-card-n">{n}</span>
      <h3 className="serif pitch-h3">{t}</h3>
      <p>{d}</p>
    </div>
  );
}

const SLIDES = [Title, Economy, Growth, Problem, Solution, Live, Money, Flow, End];

export const PITCH_BANDS = { OrnamentBand, ZigzagBand };
