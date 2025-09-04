import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonialList = [
    {
      id: 1,
      customerName: "Kalai",
      star: 5,
      message:
        "The service was excellent! The driver arrived on time and was very professional. The car was clean and comfortable. Will definitely use again.",
    },
    {
      id: 2,
      customerName: "Shanmugam",
      star: 4,
      message:
        "I use Lovely Taxi for my daily commute to work. The app is easy to use and the drivers are always punctual. Great service!",
    },
    {
      id: 3,
      customerName: "Viswa",
      star: 5,
      message:
        "I booked a premium taxi for my anniversary and it was worth every penny. The driver was courteous and the car was luxurious. Highly recommend!",
    },
  ];

  return (
    <section id="testimonials" className="py-12 md:py-24 lg:py-32 bg-teal-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              What Our Customers Say
            </h2>
            <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Don't just take our word for it, hear from our satisfied customers
            </p>
          </div>
        </div>
        <div className="grid gap-6 mt-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonialList.map((testimonial: any) => {
            return (
              <Card key={testimonial.id}>
                <CardHeader className="flex flex-row items-center gap-4 pb-2">
                  <Avatar>
                    <AvatarImage src="/placeholder.svg" alt="Avatar" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="grid gap-1">
                    <h4 className="text-sm font-semibold">
                      {testimonial.customerName}
                    </h4>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 text-primary ${i + 1 <= testimonial.star ? "fill-primary" : ""}`}
                        />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">{testimonial.message}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
