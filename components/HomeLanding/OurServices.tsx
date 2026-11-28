import {
  Briefcase,
  Car,
  Clock,
  PlaneTakeoff,
  Star,
  Users,
} from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Standard Taxi",
    description:
      "Comfortable sedans for everyday travel needs. Perfect for 1-4 passengers.",
    iconClass: "bg-[#FFE0E0] text-[#E5484D]",
  },
  {
    icon: Star,
    title: "Premium Service",
    description:
      "Luxury vehicles with professional drivers for a premium experience.",
    iconClass: "bg-[#FFE8E0] text-[var(--brand-orange)]",
  },
  {
    icon: PlaneTakeoff,
    title: "Airport Transfer",
    description:
      "Reliable airport pickup and drop-off services with flight tracking.",
    iconClass: "bg-[#F0E8FF] text-[#6C3BFF]",
  },
  {
    icon: Users,
    title: "Family Van",
    description:
      "Spacious vans for larger groups or families. Can accommodate up to 7 passengers.",
    iconClass: "bg-[#EDE4FF] text-[#7B4DFF]",
  },
  {
    icon: Briefcase,
    title: "Corporate Travel",
    description:
      "Business accounts with monthly billing and detailed trip reports.",
    iconClass: "bg-[#FFE8E0] text-[var(--brand-orange)]",
  },
  {
    icon: Clock,
    title: "Hourly Booking",
    description:
      "Book by the hour for meetings, shopping, or flexible local travel.",
    iconClass: "bg-[#F0E8FF] text-[#6C3BFF]",
  },
];

export function OurServices() {
  return (
    <section
      id="services"
      className="rounded-[2rem] bg-[#F7F2FF] px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-black tracking-[-0.04em] text-slate-900 sm:text-3xl md:text-4xl">
          Our Services
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          We offer a variety of services to meet your transportation needs
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className="rounded-2xl border border-[#EDE4FF] bg-white p-5 shadow-[0_12px_32px_rgba(45,0,94,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(45,0,94,0.1)]"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl ${service.iconClass}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
