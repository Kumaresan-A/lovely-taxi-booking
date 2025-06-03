import BookingFormNew  from "./BookingSection/booking-form-new";
import { HowItWorks } from "./HowItWorks";
import { Features } from "./Features";
import { Testimonials } from "./Testimonials";
import { BookingOperation } from "../Operations/BookingOperation";

const HomeOne = () => {
    return (
      <div className="w-full">
        <BookingOperation />
        <div className="w-full flex justify-center">
          <div className="w-full max-w-7xl">
            <HowItWorks />
            <Features />
            <Testimonials />
          </div>
        </div>
      </div>
    )
  }

  export default HomeOne