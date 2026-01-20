import Image from "next/image";

import Link from "@/components/Common/Link";
import { AppleIcon, PlayIcon } from "@/components/Icons/icons";
import { Button } from "@/components/ui/button";

export function Download() {
  return (
    <section id="download" className="py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Download Our App
              </h2>
              <p className="max-w-[600px] text-gray-500 md:text-xl">
                Get the Lovely Taxi app for a seamless booking experience.
                Available on iOS and Android.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="#">
                <Button variant="outline" size="lg" className="w-full gap-2">
                  <AppleIcon className="h-5 w-5" />
                  App Store
                </Button>
              </Link>
              <Link href="#">
                <Button variant="outline" size="lg" className="w-full gap-2">
                  <PlayIcon className="h-5 w-5" />
                  Google Play
                </Button>
              </Link>
            </div>
          </div>
          <div className="mx-auto lg:ml-0 relative">
            <Image
              src="/placeholder.svg?height=600&width=300"
              alt="Mobile App"
              width={300}
              height={600}
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
