import PopularCities from "../ui/PopularCities";
import PopularStates from "../ui/PopularStates";
import Services from "../ui/Services";

import { Banner } from "./Banner";
import { BookingSection } from "./BookingSection";
import { Features } from "./Features";
import { HowItWorks } from "./HowItWorks";
import { Testimonials } from "./Testimonials";
import { WhyChooseSection } from "./WhyChooseSection";

const HomeOne = () => {
  return (
    <div className="w-full">
      <Banner />
      <BookingSection />
      <HowItWorks />
      <WhyChooseSection />
      <Features />
      <Testimonials />
      <Services />
      <PopularCities />
      <PopularStates />
    </div>
  );
};

export default HomeOne;
