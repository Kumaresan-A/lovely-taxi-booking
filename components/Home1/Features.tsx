import { Car, CreditCard, PlaneTakeoff, Smartphone, Users } from "lucide-react";

export function Features() {
  const services = [
    {
      icon: <Car className="h-6 w-6" />,
      title: "Standard Taxi",
      description:
        "Comfortable sedans for everyday travel needs. Perfect for 1-4 passengers.",
      isShow: true,
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Family Van",
      description:
        "Spacious vans for larger groups or families. Can accommodate up to 7 passengers.",
      isShow: true,
    },
    {
      icon: <Car className="h-6 w-6" />,
      title: "Premium Service",
      description:
        "Luxury vehicles with professional drivers for a premium experience.",
      isShow: true,
    },
    {
      icon: <PlaneTakeoff className="h-6 w-6" />,
      title: "Airport Transfers",
      description:
        "Reliable airport pickup and drop-off services with flight tracking.",
      isShow: true,
    },
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile App",
      description:
        "Book, track, and manage your rides with our easy-to-use app.",
      isShow: true,
      isShowUpcoming: true,
    },
    {
      icon: <CreditCard className="h-6 w-6" />,
      title: "Corporate Accounts",
      description:
        "Business accounts with monthly billing and detailed reports.",
      isShow: false,
      isShowUpcoming: true,
    },
  ];

  return (
    <section id="services" className="px-4 py-12 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6C3BFF]/10 bg-[#F4EEFF] px-3 py-1.5 text-sm font-medium text-[#6C3BFF]">
              <span className="h-2 w-2 rounded-full bg-[#FF7A45]" />
              Premium travel options
            </div>
            <h2 className="text-3xl font-black tracking-[-0.06em] text-slate-900 sm:text-4xl md:text-5xl">
              Our Services
            </h2>
            <p className="max-w-[900px] text-slate-600 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer a variety of services to meet your transportation needs
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item: any) => {
            if (!item.isShow) return null;
            return (
              <div
                key={item.title}
                className="group flex cursor-pointer flex-col rounded-[1.5rem] border border-[#F0E8FF] bg-white/80 p-6 shadow-[0_16px_40px_rgba(108,59,255,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(108,59,255,0.14)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6C3BFF] to-[#FF5C8A] text-white shadow-lg shadow-[#6C3BFF]/20 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
