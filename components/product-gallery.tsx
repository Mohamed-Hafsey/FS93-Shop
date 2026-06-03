"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(images[0]);
  const gallery = images.length ? images : ["https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80"];

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-lg bg-graphite">
        <Image alt={name} className="object-cover" fill sizes="(min-width: 1024px) 50vw, 100vw" src={active || gallery[0]} />
      </div>
      <div className="mt-3 grid grid-cols-4 gap-3">
        {gallery.map((image) => (
          <button className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-graphite focus:border-accent" key={image} onClick={() => setActive(image)}>
            <Image alt={name} className="object-cover" fill sizes="25vw" src={image} />
          </button>
        ))}
      </div>
    </div>
  );
}
