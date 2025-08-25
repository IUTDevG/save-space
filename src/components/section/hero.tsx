import { Apple, Play } from "lucide-react";
import { Button } from "../button";
import { WeSave } from "../icons/we-save";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 items-center">
        {/* Left content */}
        <div>
          <div className="mb-6">
            <h1>
              You Don&apos;t Save,
              <span className="text-background bg-we-save text-nowrap">We Save!</span>
            </h1>
            <h2>Your Money, Your Terms.</h2>
          </div>

          <p className="text-foreground/90 text-lg mb-8 leading-relaxed">
            Disrupting the traditional financial sector by offering better
            financial solutions, while staying true to the human values of
            trust, honesty, and fairness. Secure your future with our secure
            investments.
          </p>

          <Button variant="primary">Create Free Account</Button>

          {/* Downloadble link*/}

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="outline"
              className="flex items-center justify-center gap-2"
            >
              <Apple />
              Get On Apple
            </Button>

            <Button
              variant="outline"
              className="flex items-center justify-center gap-2"
            >
              <Play />
              Get On Android
            </Button>
          </div>
        </div>

        {/* Righ section  */}

        <div className="">
          <div className="relative flex lg:justity-center justify-end">
            {/* <div className="absolute h-full w-full"> */}
              <Image
                src={"/images/hero.svg"}
                alt="Hero Image"
                objectFit="cover"
                width={500}
                height={500}
              />
            {/* </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};
