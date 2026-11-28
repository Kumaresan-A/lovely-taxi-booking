import { POPULAR_DISTRICTS } from "../../lib/web/constants/outStationService";

export function CityTags() {
  return (
    <section
      id="popular-cities"
      className="rounded-[2rem] bg-[#F7F2FF] px-4 py-12 sm:px-6 md:py-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-black tracking-[-0.04em] text-slate-900 sm:text-3xl md:text-4xl">
          Intercity Cab Availability
        </h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-base">
          Quick links to our most requested routes across South India
        </p>
      </div>

      <div className="mt-8 overflow-x-auto sm:mt-10 sm:overflow-visible">
        <ul className="flex min-w-max flex-wrap justify-center gap-2.5 sm:min-w-0 sm:gap-3">
          {POPULAR_DISTRICTS.map((city) => (
            <li key={city}>
              <a
                href={`/${city.toLowerCase().replace(/\s+/g, "-")}-one-way-taxi`}
                className="inline-flex rounded-full bg-[#EDE4FF] px-4 py-2 text-sm font-medium text-[#4B2A8A] transition hover:bg-[#E0D4FF]"
              >
                {city}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
