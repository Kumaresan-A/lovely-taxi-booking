import { ChevronRight } from "lucide-react";

const POPULAR_STATES = [
  "TAMIL NADU",
  "KARNATAKA",
  "KERALA",
  "ANDHRA PRADESH",
  "PUDUCHERRY",
];

const PopularStates = () => {
  return (
    <section id="popular-states" className="bg-teal-50 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Popular States
          </p>
          <p className="text-base text-muted-foreground">
            Quick links to our most requested routes across South India.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card/80 shadow-sm">
          <ul className="flex flex-wrap items-center gap-3 px-4 py-4 sm:px-6 sm:py-5 md:py-6">
            {POPULAR_STATES.map((state) => (
              <li
                key={state}
                className="flex items-center gap-1.5 rounded-full bg-secondary/60 px-3 py-2 text-sm font-medium text-foreground shadow-sm ring-1 ring-border/60"
              >
                <ChevronRight className="h-4 w-4 text-primary" />
                <span>{state}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PopularStates;
