"use client";

import { BookingOperation } from "@/components/Operations/BookingOperation";

import BookingForm from "./BookingForm";

export function BookingCard() {
  return (
    <section
      id="booking"
      className="relative z-20 -mt-10 px-4 sm:-mt-14 sm:px-6 lg:-mt-20 lg:px-8"
    >
      <div className="mx-auto w-full max-w-xl lg:max-w-2xl">
        <BookingOperation FormComponent={BookingForm} />
      </div>
    </section>
  );
}
