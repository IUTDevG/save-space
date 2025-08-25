import { Apple, Play } from "lucide-react";
import { Button } from "../ui/button";
import { WeSave } from "../icons/we-save";
import Image from "next/image";

export const HeroSection = () => {
  return (
    <section className="py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              You Don&apos;t Save,{" "}
              <span className="text-background bg-we-save px-2 py-1 rounded whitespace-nowrap">
                We Save!
              </span>
            </h1>
            <h2 className="text-2xl lg:text-3xl font-semibold text-foreground/90">
              Your Money, Your Terms.
            </h2>
          </div>

          <p className="text-foreground/90 text-lg lg:text-xl leading-relaxed max-w-lg">
            Disrupting the traditional financial sector by offering better
            financial solutions, while staying true to the human values of
            trust, honesty, and fairness. Secure your future with our secure
            investments.
          </p>

          <div className="space-y-6">
            <Button variant="primary" className="text-lg px-8 py-4">
              Create Free Account
            </Button>

            <div className="space-y-3">
              <p className="text-sm text-foreground/70 font-medium">
                Download our mobile app:
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  className="flex items-center justify-center gap-2 text-sm"
                >
                  <Apple size={20} />
                  Get On Apple Store
                </Button>

                <Button
                  variant="outline"
                  className="flex items-center justify-center gap-2 text-sm"
                >
                  <Play size={20} />
                  Get On Play Store
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="relative">
            <Image
              src="/images/hero.svg"
              alt="SaveSpace Financial Solutions Illustration"
              width={500}
              height={500}
              className="max-w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};
