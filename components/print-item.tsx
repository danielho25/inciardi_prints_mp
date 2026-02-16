"use client";

import Image from "next/image";
import Link from "next/link";
import { InciardiPrint } from "@/types";
import { formatPrice } from "@/lib/utils";

interface PrintItemProps {
  print: InciardiPrint;
}

export function PrintItem({ print }: PrintItemProps) {
  return (
    <Link href={`/listings/${print.id}`} className="group block">
      <div className="space-y-3">
        {/* Print Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-muted editorial-hover">
          <Image
            src={print.imageUrl}
            alt={print.title}
            fill
            className="transition-transform duration-300 hover:scale-105"
            // className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {/* Print Details */}
        <div className="space-y-1">
          <h3 className="text-base font-light tracking-wide">{print.title}</h3>
          <p className="text-sm text-muted-foreground">
            {formatPrice(print.price)}
          </p>
        </div>
      </div>
    </Link>
  );
}
