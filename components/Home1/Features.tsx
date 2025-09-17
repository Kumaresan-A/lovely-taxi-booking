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
    <section id="services" className="py-12 md:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Our Services
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              We offer a variety of services to meet your transportation needs
            </p>
          </div>
        </div>

        <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((item: any) => {
            if (!item.isShow) return null;
            return (
              <div
                key={item.title}
                className="flex flex-col p-6 rounded-lg border bg-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
