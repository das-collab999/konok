"use client";

import { Photo, hasPhoto } from "./Photo";
import { Medallion } from "./ethno";

/**
 * Место под фотографию.
 *
 * Если снимок есть — показываем его. Если нет — не подсовываем рисунок,
 * а оставляем спокойную войлочную плашку с узором: так видно, что кадра
 * пока нет, и это не выглядит дешёвой картинкой.
 */
export function PhotoSlot({
  name,
  alt,
  ratio = "3/2",
  sizes = "100vw",
  priority = false,
  className = "",
}: {
  name?: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  // если ширину задал вызывающий (например, маленькое превью в колонке),
  // не навязываем w-full — иначе картинка распирает колонку
  const hasWidth = /(^|\s)(w-|max-w-)/.test(className);
  const box = `block object-cover ${hasWidth ? "" : "w-full"} ${className}`;

  if (hasPhoto(name)) {
    return (
      <Photo
        name={name as string}
        alt={alt}
        sizes={sizes}
        priority={priority}
        className={box}
        // пропорция задаётся снаружи через style, чтобы не плодить классы
      />
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#F6E3D6,#f1ede4)] ${className}`}
      style={{ aspectRatio: ratio }}
      aria-hidden="true"
    >
      <Medallion id={`slot-${name ?? alt}`} size={220} color="#B0141F" className="h-auto max-h-[60%] w-[50%] max-w-[150px] opacity-[0.16]" />
    </div>
  );
}
