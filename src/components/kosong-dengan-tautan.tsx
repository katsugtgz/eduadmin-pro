import Link from "next/link";

import { Button } from "@/components/ui/button";

export interface KosongDenganTautanProps {
  pesan: string;
  /** Bila dihilangkan, hanya pesan yang ditampilkan (tanpa CTA). */
  href?: string;
  labelTautan?: string;
  judul?: string;
}

export function KosongDenganTautan({
  pesan,
  href,
  labelTautan,
  judul,
}: KosongDenganTautanProps) {
  return (
    <section className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-outline-variant bg-surface-container-low/80 p-8 text-center text-sm text-on-surface-variant">
      {judul ? (
        <h3 className="font-display text-lg tracking-tight text-on-surface">
          {judul}
        </h3>
      ) : null}
      <p className="max-w-md text-pretty leading-relaxed">{pesan}</p>
      {href && labelTautan ? (
        <Button asChild variant="secondary" size="sm">
          <Link href={href}>{labelTautan}</Link>
        </Button>
      ) : null}
    </section>
  );
}

export default KosongDenganTautan;
