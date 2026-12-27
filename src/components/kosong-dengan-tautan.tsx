import Link from "next/link";
import { ArrowRight, Inbox } from "lucide-react";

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
    <section className="flex flex-col items-center justify-center gap-3 rounded-[var(--radius-container)] border border-dashed border-border-emphasized bg-card/75 px-6 py-10 text-center shadow-warm">
      <span
        aria-hidden="true"
        className="flex size-11 items-center justify-center rounded-[var(--radius-element)] border border-border bg-background text-muted-foreground"
      >
        <Inbox className="size-5" />
      </span>
      <div className="flex max-w-md flex-col gap-1">
        {judul ? (
          <h3 className="font-display text-base font-bold text-foreground">
            {judul}
          </h3>
        ) : null}
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          {pesan}
        </p>
      </div>
      {href && labelTautan ? (
        <Button asChild variant="outline" size="sm" className="mt-1">
          <Link href={href}>
            {labelTautan}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </Button>
      ) : null}
    </section>
  );
}

export default KosongDenganTautan;
