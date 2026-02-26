import { CheckCircle2, Clock, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import UserImagePlaceholder from "@/public/images/user-specs.png";

export const metadata: Metadata = {
  title: "About Us - Lovely Taxi Services",
  description:
    "Learn about Lovely Taxi Services - Your trusted partner for safe and reliable transportation across South India.",
};

const stats = [
  { id: 1, name: "Happy Customers", value: "100+", icon: Users },
  { id: 2, name: "Rides Completed", value: "5000+", icon: CheckCircle2 },
  { id: 3, name: "Cities Covered", value: "10+", icon: MapPin },
  { id: 4, name: "Years Experience", value: "5+", icon: Clock },
];

const features = [
  {
    name: "24/7 Customer Support",
    description:
      "Our dedicated support team is available round the clock to assist you with any queries or assistance you may need during your journey.",
    icon: Headset,
  },
  {
    name: "Verified Drivers",
    description:
      "All our drivers are thoroughly vetted, trained, and certified to ensure your safety and comfort throughout the journey.",
    icon: ShieldCheck,
  },
  {
    name: "Best Price Guarantee",
    description:
      "We offer the most competitive rates for intercity travel with no hidden charges and transparent pricing.",
    icon: Tag,
  },
  {
    name: "Wide Fleet Selection",
    description:
      "Choose from a variety of well-maintained vehicles to suit your travel needs and group size.",
    icon: Car,
  },
];

const team = [
  {
    name: "Jothiswaran",
    role: "Founder & CEO",
    image: UserImagePlaceholder,
  },
  {
    name: "Jothiswaran",
    role: "Operations Head",
    image: UserImagePlaceholder,
  },
  {
    name: "Jothiswaran",
    role: "Customer Success",
    image: UserImagePlaceholder,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary/90 to-primary/70">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              About Lovely Taxi Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-foreground/90">
              Your trusted partner for safe, reliable, and comfortable
              transportation across South India.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="mx-auto flex max-w-xs flex-col gap-y-4"
              >
                <dt className="text-base leading-7 text-muted-foreground">
                  {stat.name}
                </dt>
                <dd className="order-first text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Our Story */}
      <div className="relative bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our Story
            </h2>
            <div className="mt-6 flex flex-col gap-x-8 gap-y-20 lg:flex-row">
              <div className="lg:w-full lg:max-w-2xl lg:flex-auto">
                <p className="text-base leading-7 text-muted-foreground">
                  Founded in 2018, Lovely Taxi Services began with a simple
                  mission: to provide reliable and affordable transportation
                  services across South India. What started as a small fleet of
                  cars has grown into a trusted name in intercity travel,
                  serving thousands of satisfied customers.
                </p>
                <p className="mt-6 text-base leading-7 text-muted-foreground">
                  Our commitment to quality service, punctuality, and customer
                  satisfaction has been the cornerstone of our success. We take
                  pride in connecting people and places, making travel
                  convenient and comfortable for everyone.
                </p>
                <p className="mt-6 text-base leading-7 text-muted-foreground">
                  Today, we continue to expand our services while maintaining
                  the personal touch and attention to detail that our customers
                  have come to expect from us.
                </p>
              </div>
              <div className="lg:flex lg:flex-auto lg:justify-center">
                <Image
                  src={UserImagePlaceholder}
                  alt="Our Taxi Fleet"
                  width={600}
                  height={400}
                  className="w-full max-w-lg rounded-2xl bg-gray-50 object-cover shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-secondary/20 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-primary">
              Why Choose Us
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              We&apos;re changing the way people travel
            </p>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Experience the difference with our customer-centric approach and
              commitment to excellence.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
              {features.map((feature) => (
                <div key={feature.name} className="relative pl-16">
                  <dt className="text-base font-semibold leading-7 text-foreground">
                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                      <feature.icon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </div>
                    {feature.name}
                  </dt>
                  <dd className="mt-2 text-base leading-7 text-muted-foreground">
                    {feature.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Meet our leadership
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              A team of passionate individuals dedicated to making your travel
              experience exceptional.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {team.map((person) => (
              <div key={person.name} className="flex flex-col items-center">
                <Image
                  className="h-48 w-48 rounded-full object-cover"
                  src={person.image}
                  alt={person.name}
                  width={192}
                  height={192}
                />
                <h3 className="mt-6 text-base font-semibold leading-7 tracking-tight text-foreground">
                  {person.name}
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {person.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary">
        <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to experience the difference?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-primary-foreground/90">
              Book your ride today and travel with the most trusted taxi service
              in South India.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-gray-100"
                asChild
              >
                <a href="/">Book Now</a>
              </Button>
              {/* <Button
                variant="outline"
                size="lg"
                className="border-white bg-white"
                asChild
              >
                <a href="/contact">Contact Us</a>
              </Button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Add missing icon components
function Headset(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
      <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
    </svg>
  );
}

function Tag(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
      <path d="M7 7h.01" />
    </svg>
  );
}

function Car(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.1-1.7-.4-2.4L19 5h-1M5 17H3c-.6 0-1-.4-1-1v-3c0-.9.1-1.7.4-2.4L5 5h1" />
      <path d="M3 9h18" />
      <path d="M15 17a4 4 0 0 1-8 0" />
      <path d="M8 5l-3-3" />
      <path d="M16 5l3-3" />
    </svg>
  );
}

function MapPin(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
