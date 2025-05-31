import BookingFormNew  from "./BookingSection/booking-form-new";
import { HowItWorks } from "./HowItWorks";
import { Features } from "./Features";
import { Testimonials } from "./Testimonials";
import { BookingOperation } from "../Operations/BookingOperation";

const HomeOne = () => {
    return (
      <div className="flex flex-col min-h-screen">
        <main className="flex-1">
          <BookingOperation />
          <HowItWorks />
          <Features />
          <Testimonials />
        </main>
      </div>
    )
  }

  export default HomeOne