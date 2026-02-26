import { Car } from "lucide-react";
import { dynamicURLGenerator } from "../../../lib/helpers/dynamicPage.helpers";
import {
  firstLetterCaps,
  getAreaFromURL,
} from "../../../lib/helpers/string.helpers";
import InnerLink from "../../Common/Link";

interface IOutStationServicesTypes {
  slug: string;
}

const OutStationServices = (props: IOutStationServicesTypes) => {
  const { slug } = props;

  const area = getAreaFromURL(slug);
  const areaList = dynamicURLGenerator(area);

  return (
    <section
      id="city-services"
      className="bg-gradient-to-b from-background via-secondary/50 to-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            Services
          </p>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Intercity Cab Availability
          </h2>
          <p className="text-base text-muted-foreground md:text-lg">
            Explore the city-to-city cab combinations showcased in the provided
            design and keep everything accessible within an accordion
            experience.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_35px_-25px_rgba(0,0,0,0.18)]">
            <div className="px-5 py-4 text-left text-base font-semibold uppercase tracking-wide text-primary">
              {`${firstLetterCaps(area)} One Way Taxi`}
            </div>
            <div className="px-5 pb-4">
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {areaList.map((route) => (
                  <InnerLink
                    key={route.area}
                    href={`/${slug}/${area}-to-${route.area}-one-way-taxi`}
                    className="flex items-start gap-3 rounded-xl border border-border bg-secondary/70 p-3 text-sm text-muted-foreground shadow-sm hover:bg-secondary/80 transition-colors"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Car className="h-4 w-4" />
                    </span>
                    <span className="font-medium text-foreground">
                      {route.text}
                    </span>
                  </InnerLink>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OutStationServices;
