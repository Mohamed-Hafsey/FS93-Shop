import type { Testimonial } from "@prisma/client";
import { Star } from "lucide-react";
import { Card } from "@/components/ui";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <Card>
      <div className="mb-4 flex gap-1 text-gold">
        {Array.from({ length: testimonial.rating }).map((_, index) => <Star fill="currentColor" size={16} key={index} />)}
      </div>
      <p className="text-sm leading-6 text-steel">&ldquo;{testimonial.quote}&rdquo;</p>
      <p className="mt-5 font-semibold">{testimonial.name}</p>
    </Card>
  );
}
