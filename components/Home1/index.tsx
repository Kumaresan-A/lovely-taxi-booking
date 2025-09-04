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
      <div className="w-full flex justify-center">
        <div className="w-full">
          <HowItWorks />
          <WhyChooseSection />
          <Features />
          <Testimonials />
        </div>
      </div>
    </div>
  );
};

export default HomeOne;
