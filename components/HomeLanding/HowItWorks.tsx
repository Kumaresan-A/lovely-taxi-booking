import { Calendar, Car, MapPin } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    title: "Enter Location",
    description: "Enter your pickup location and destination to get started.",
    tint: "from-[#FFE8E0] to-[#FFF5F0]",
    iconBg: "bg-[var(--brand-orange)]",
  },
  {
    icon: Calendar,
    title: "Choose Date & Time",
    description:
      "Select when you need the ride and choose your preferred vehicle.",
    tint: "from-[#F3E9FF] to-[#FBF5FF]",
    iconBg: "bg-[#6C3BFF]",
  },
  {
    icon: Car,
    title: "Confirm & Ride",
    description: "Confirm your booking and enjoy your comfortable ride.",
    tint: "from-[#FFE4EC] to-[#FFF5F8]",
    iconBg: "bg-[#FF5C8A]",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="rounded-[2rem] bg-[#F7F2FF] px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-black tracking-[-0.04em] text-slate-900 sm:text-3xl md:text-4xl">
          How It Works
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Just a few simple steps
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className={`rounded-2xl bg-gradient-to-br ${step.tint} p-6 text-center shadow-[0_12px_32px_rgba(45,0,94,0.06)]`}
            >
              <div
                className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full ${step.iconBg} text-white shadow-md`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
