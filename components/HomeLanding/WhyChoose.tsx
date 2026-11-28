import { Heart, Shield, UserRound } from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "24/7 Availability",
    description:
      "Book a ride anytime, anywhere. Our drivers are available round the clock.",
    ring: "bg-[#FFE8E0] text-[var(--brand-orange)]",
  },
  {
    icon: UserRound,
    title: "Top Rated Drivers",
    description:
      "All our drivers are verified, experienced, and highly rated by customers.",
    ring: "bg-[#F0E8FF] text-[#6C3BFF]",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    description:
      "Your safety is our priority with verified rides and secure booking.",
    ring: "bg-[#FFE4EC] text-[#FF5C8A]",
  },
];

export function WhyChoose() {
  return (
    <section className="rounded-[2rem] bg-white px-4 py-12 shadow-[0_12px_32px_rgba(45,0,94,0.04)] sm:px-6 md:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-black tracking-[-0.04em] text-slate-900 sm:text-3xl md:text-4xl">
          Why Choose Lovely Taxi?
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Experience the best taxi service with our commitment to safety,
          reliability, and convenience.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 md:grid-cols-3 md:gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="text-center">
              <div
                className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${feature.ring}`}
              >
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
