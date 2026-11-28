import { BookingCard } from "./BookingCard";
import { CityTags } from "./CityTags";
import { Hero } from "./Hero";
import { HowItWorks } from "./HowItWorks";
import { OurServices } from "./OurServices";
import { Testimonials } from "./Testimonials";
import { WhyChoose } from "./WhyChoose";

const HomeLanding = () => {
  return (
    <div className="w-full overflow-x-hidden">
      <Hero />
      <BookingCard />
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:space-y-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <HowItWorks />
        <WhyChoose />
        <OurServices />
        <Testimonials />
        <CityTags />
      </div>
    </div>
  );
};

export default HomeLanding;
