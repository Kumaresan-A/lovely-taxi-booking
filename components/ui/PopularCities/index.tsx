import { ChevronRight } from "lucide-react";

const POPULAR_CITIES = [
  "Chennai",
  "Coimbatore",
  "Madurai",
  "Trichy",
  "Bangalore",
  "Salem",
  "Vellore",
  "Rameswaram",
  "Tiruvannamalai",
  "Villupuram",
  "Tirunelveli",
  "Melmaruvathur",
  "Pondicherry",
];

const PopularCities = () => {
  return (
    <section id="popular-cities" className="bg-pink-50 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Popular Cities
          </p>
          <p className="text-base text-muted-foreground">
            Quick links to our most requested routes across South India.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card/80 shadow-sm">
          <ul className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-6 sm:py-5 md:py-6">
            {POPULAR_CITIES.map((city) => (
              <li
                key={city}
                className="flex items-center gap-1.5 rounded-full bg-secondary/60 px-3 py-2 text-sm font-medium text-foreground shadow-sm ring-1 ring-border/60"
              >
                <ChevronRight className="h-4 w-4 text-primary" />
                <span>{city}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PopularCities;
