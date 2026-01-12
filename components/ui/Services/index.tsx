import { Car } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type CityService = {
  title: string;
  routes: string[];
};

const CITY_SERVICES: CityService[] = [
  {
    title: "CAB SERVICE FROM CHENNAI",
    routes: [
      "Chennai to Bangalore one way taxi",
      "Chennai to Pondicherry one way taxi",
      "Chennai to Madurai one way taxi",
      "Chennai to Trichy one way taxi",
      "Chennai to Vellore one way taxi",
      "Chennai to Neyveli one way taxi",
      "Chennai to Pattukottai one way taxi",
      "Chennai to Karur one way taxi",
      "Chennai to Sangaranarkoil one way taxi",
      "Chennai to Gudiyattam one way taxi",
      "Chennai to Kanniyakumari one way taxi",
      "Chennai to Ambur one way taxi",
      "Chennai to Sattur one way taxi",
      "Chennai to Kumbakonam one way taxi",
      "Chennai to Ariyalur one way taxi",
      "Chennai to Velankanni one way taxi",
      "Chennai to Nagercoil one way taxi",
      "Chennai to Yercaud one way taxi",
      "Chennai to Srirangam one way taxi",
      "Chennai to Nellore one way taxi",
      "Chennai to Coimbatore one way taxi",
      "Chennai to Kodaikanal one way taxi",
      "Chennai to Salem one way taxi",
      "Chennai to Tirupati one way taxi",
      "Chennai to Tiruvannamalai one way taxi",
      "Chennai to Thoothukudi one way taxi",
      "Chennai to Sivakasi one way taxi",
      "Chennai to Paramakudi one way taxi",
      "Chennai to Virudhunagar one way taxi",
      "Chennai to Srivilliputhur one way taxi",
      "Chennai to Tirunelveli one way taxi",
      "Chennai to Tiruchendur one way taxi",
      "Chennai to Hosur one way taxi",
      "Chennai to Erode one way taxi",
      "Chennai to Thanjavur one way taxi",
      "Chennai to Ooty one way taxi",
      "Chennai to Dindugal one way taxi",
      "Chennai to Thiruvananthapuram one way taxi",
      "Chennai to Karaikudi one way taxi",
      "Chennai to Palani one way taxi",
      "Chennai to Arani one way taxi",
      "Chennai to Vaniyambadi one way taxi",
      "Chennai to Namakkal one way taxi",
      "Chennai to Manaparai one way taxi",
      "Chennai to Panruti one way taxi",
      "Chennai to Karaikal one way taxi",
      "Chennai to Kallakuruchi one way taxi",
      "Chennai to Chittoor one way taxi",
      "Chennai to Vathieswarankoil one way taxi",
      "Chennai to Chidambaram one way taxi",
      "Chennai to Sirkazhi one way taxi",
      "Chennai to Cuddalore one way taxi",
    ],
  },
  {
    title: "CAB SERVICE FROM COIMBATORE",
    routes: [
      "Coimbatore to Bangalore drop taxi",
      "Coimbatore to Pondicherry drop taxi",
      "Coimbatore to Madurai drop taxi",
      "Coimbatore to Trichy drop taxi",
      "Coimbatore to Vellore drop taxi",
      "Coimbatore to Chennai drop taxi",
      "Coimbatore to Kodaikanal drop taxi",
      "Coimbatore to Salem drop taxi",
      "Coimbatore to Tirupati drop taxi",
      "Coimbatore to Tiruvannamalai drop taxi",
      "Coimbatore to Hosur drop taxi",
      "Coimbatore to Erode drop taxi",
      "Coimbatore to Thanjavur drop taxi",
      "Coimbatore to Ooty drop taxi",
      "Coimbatore to Thiruvananthapuram drop taxi",
      "Coimbatore to Dindugal drop taxi",
    ],
  },
  {
    title: "CAB SERVICE FROM MADURAI",
    routes: [
      "Madurai to Bangalore one way cab",
      "Madurai to Pondicherry one way cab",
      "Madurai to Thiruvananthapuram one way cab",
      "Madurai to Trichy one way cab",
      "Madurai to Vellore one way cab",
      "Madurai to Chennai one way cab",
      "Madurai to Kodaikanal one way cab",
      "Madurai to Salem one way cab",
      "Madurai to Tirupati one way cab",
      "Madurai to Tiruvannamalai one way cab",
      "Madurai to Hosur one way cab",
      "Madurai to Erode one way cab",
      "Madurai to Thanjavur one way cab",
      "Madurai to Ooty one way cab",
      "Madurai to Tirunelveli one way cab",
      "Madurai to Dindugal one way cab",
    ],
  },
  {
    title: "CAB SERVICE FROM TRICHY",
    routes: [
      "Trichy to Bangalore taxi",
      "Trichy to Pondicherry taxi",
      "Trichy to Coimbatore taxi",
      "Trichy to Madurai taxi",
      "Trichy to Vellore taxi",
      "Trichy to Chennai taxi",
      "Trichy to Salem taxi",
      "Trichy to Tirupati taxi",
      "Trichy to Tiruvannamalai taxi",
      "Trichy to Hosur taxi",
      "Trichy to Erode taxi",
      "Trichy to Sattur taxi",
      "Trichy to Ooty taxi",
      "Trichy to Kallakuruchi taxi",
    ],
  },
  {
    title: "CAB SERVICE FROM VELLORE",
    routes: [
      "Vellore to Bangalore one way cab",
      "Vellore to Pondicherry one way cab",
      "Vellore to Chennai one way cab",
      "Vellore to Madurai one way cab",
      "Vellore to Trichy one way cab",
      "Vellore to Coimbatore one way cab",
      "Vellore to Kodaikanal one way cab",
      "Vellore to Salem one way cab",
      "Vellore to Tirumala one way cab",
      "Vellore to Villupuram one way cab",
      "Vellore to Hosur one way cab",
      "Vellore to Erode one way cab",
      "Vellore to Thanjavur one way cab",
      "Vellore to Ooty one way cab",
      "Vellore to Dindugal one way cab",
    ],
  },
  {
    title: "CAB SERVICE FROM SALEM",
    routes: [
      "Salem to Bangalore drop taxi",
      "Salem to Pondicherry drop taxi",
      "Salem to Chennai drop taxi",
      "Salem to Madurai drop taxi",
      "Salem to Vellore drop taxi",
      "Salem to Kodaikanal drop taxi",
      "Salem to Trichy drop taxi",
      "Salem to Tirupati drop taxi",
      "Salem to Tiruvannamalai drop taxi",
      "Salem to Hosur drop taxi",
      "Salem to Pollachi drop taxi",
      "Salem to Thanjavur drop taxi",
      "Salem to Ooty drop taxi",
      "Salem to Dindugal drop taxi",
    ],
  },
  {
    title: "CAB SERVICE FROM BANGALORE",
    routes: [
      "Bangalore to Chennai one way taxi",
      "Bangalore to Pondicherry one way taxi",
      "Bangalore to Coimbatore one way taxi",
      "Bangalore to Madurai one way taxi",
      "Bangalore to Vellore one way taxi",
      "Bangalore to Trichy one way taxi",
      "Bangalore to Kodaikanal one way taxi",
      "Bangalore to Salem one way taxi",
      "Bangalore to Tirupati one way taxi",
      "Bangalore to Tiruvannamalai one way taxi",
      "Bangalore to Thiruttani one way taxi",
      "Bangalore to Erode one way taxi",
      "Bangalore to Thanjavur one way taxi",
      "Bangalore to Ooty one way taxi",
      "Bangalore to Dindugal one way taxi",
    ],
  },
];

const Services = () => {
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

        <Accordion
          type="single"
          collapsible
          defaultValue="service-0"
          className="mt-10 space-y-4"
        >
          {CITY_SERVICES.map((service, index) => (
            <AccordionItem
              key={service.title}
              value={`service-${index}`}
              className="overflow-hidden rounded-2xl border border-border bg-card shadow-[0_10px_35px_-25px_rgba(0,0,0,0.18)]"
            >
              <AccordionTrigger className="px-5 text-left text-base font-semibold uppercase tracking-wide text-primary">
                {service.title}
              </AccordionTrigger>
              <AccordionContent className="px-5">
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {service.routes.map((route) => (
                    <li
                      key={route}
                      className="flex items-start gap-3 rounded-xl border border-border bg-secondary/70 p-3 text-sm text-muted-foreground shadow-sm"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Car className="h-4 w-4" />
                      </span>
                      <span className="font-medium text-foreground">
                        {route}
                      </span>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default Services;
