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
    </div>
  );
};

export default HomeOne;
