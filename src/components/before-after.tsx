import Image from "next/image";
import { BEFORE_AFTER } from "@/lib/data";
import { cn } from "@/lib/cn";
import { NewBadge } from "./new-badge";

/** « Salon — caisson LED » → ["Salon", "Caisson LED"] */
function splitTitle(t: string): [string, string] {
  const [a, b] = t.split(" — ");
  return b ? [a, b] : ["", a];
}

/** Grille de comparatifs : photo brute de chantier à gauche, version retouchée à droite. */
export function BeforeAfterGrid() {
  return (
    <ul className="columns-1 gap-5 lg:columns-2 [&>li]:mb-5">
      {BEFORE_AFTER.map((p) => {
        const portrait = p.h > p.w;
        const [room, label] = splitTitle(p.title);
        return (
          <li key={p.after} className="break-inside-avoid">
            <figure className="rounded-[24px] border border-line bg-white p-2.5 shadow-[0_18px_40px_-28px_rgb(20_40_75/0.35)]">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { src: p.before, tag: "Avant", alt: `${p.alt} — photo brute`, tone: "bg-ink/85 text-plaster" },
                  { src: p.after, tag: "Après", alt: `${p.alt} — photo retouchée`, tone: "bg-gold-gradient text-white" },
                ].map((s) => (
                  <div
                    key={s.src}
                    className={cn(
                      "group relative overflow-hidden rounded-[16px] bg-plaster-2",
                      portrait ? "aspect-[3/4]" : "aspect-[4/3]",
                    )}
                  >
                    <Image
                      src={s.src}
                      alt={s.alt}
                      fill
                      sizes="(min-width: 1024px) 300px, 50vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105 motion-reduce:group-hover:scale-100"
                    />
                    <span
                      className={cn(
                        "absolute top-2.5 left-2.5 rounded-full px-3 py-1 text-[0.65rem] font-bold tracking-[0.16em] uppercase backdrop-blur",
                        s.tone,
                      )}
                    >
                      {s.tag}
                    </span>
                  </div>
                ))}
              </div>
              <figcaption className="flex items-start justify-between gap-3 px-2 pt-4 pb-2">
                <span>
                  {room && (
                    <span className="block text-[0.65rem] font-bold tracking-[0.16em] text-accent uppercase">{room}</span>
                  )}
                  <span className="mt-1 block font-semibold text-ink">{label}</span>
                </span>
                <NewBadge addedAt={p.addedAt} className="shrink-0" />
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
