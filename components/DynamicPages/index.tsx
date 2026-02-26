import { Banner } from "../Home1/Banner";
import { BookingSection } from "../Home1/BookingSection";
import { HowItWorks } from "../Home1/HowItWorks";
import { WhyChooseSection } from "../Home1/WhyChooseSection";
import OutStationServices from "../ui/OutStationSevices";
import PopularCities from "../ui/PopularCities";
import PopularStates from "../ui/PopularStates";

const DynamicPageComponent = ({ slug }: { slug: string }) => {
  return (
    <div className="w-full">
      <Banner />
      <BookingSection />
      <HowItWorks />
      <WhyChooseSection />
      <PopularCities />
      <PopularStates />
      <OutStationServices slug={slug} />
    </div>
  );
};

export default DynamicPageComponent;
