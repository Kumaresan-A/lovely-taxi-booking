import { Star } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    id: 1,
    customerName: "Kalai",
    initials: "KA",
    star: 5,
    message:
      "The service was excellent! The driver arrived on time and was very professional. The car was clean and comfortable. Will definitely use again.",
  },
  {
    id: 2,
    customerName: "Shanmugam",
    initials: "SH",
    star: 5,
    message:
      "I use Lovely Taxi for my daily commute to work. Booking is easy and the drivers are always punctual. Great service!",
  },
  {
    id: 3,
    customerName: "Viswa",
    initials: "VI",
    star: 5,
    message:
      "I booked a premium taxi for my anniversary and it was worth every penny. The driver was courteous and the car was luxurious.",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="rounded-[2rem] bg-white px-4 py-12 shadow-[0_12px_32px_rgba(45,0,94,0.04)] sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-black tracking-[-0.04em] text-slate-900 sm:text-3xl md:text-4xl">
          What Our Customers Say
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Don&apos;t just take our word for it — hear from our riders
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.id}
            className="rounded-2xl border border-[#EDE4FF] bg-[#FBF8FF] p-5 shadow-[0_12px_32px_rgba(45,0,94,0.06)]"
          >
            <div className="mb-3 flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < testimonial.star
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              &ldquo;{testimonial.message}&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarImage
                  src="/placeholder-user.jpg"
                  alt={testimonial.customerName}
                />
                <AvatarFallback>{testimonial.initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {testimonial.customerName}
                </p>
                <p className="text-xs text-slate-500">Verified rider</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
