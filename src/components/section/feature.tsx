import { UserRoundPlus, Users, Wallet, WalletCards } from "lucide-react";
import Image from "next/image";
import { Button } from "../button";

interface Feature {
  icon: React.ReactNode;
  description: string;
}
const features: Feature[] = [
  {
    icon: <UserRoundPlus className="text-primary" />,
    description: "Create a SaveSpace account to get started. It’s free!!! ",
  },
  {
    icon: <Wallet className="text-primary" />,
    description:
      "Link your bank account to your SaveSpace account. Don’t worry your details are safe with us.",
  },
  {
    icon: <WalletCards className="text-primary" />,
    description:
      "Start saving!!! You don’t have to worry about late payments, you can tell us to automatically save for you.",
  },
  {
    icon: <Users className="text-primary" />,
    description:
      "Participate in thrifts (ajo, esusu and adashe) with your family and friends. Create a thrift plan and invite your friends to join you.",
  },
];

export const FeatureSection = () => {
  return (
    <section id="features" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 items-center">
        {/* left image */}
        <div className="">
          <div className="relative flex lg:justity-center justify-start">
            {/* <div className="absolute h-full w-full"> */}
            <Image
              src={"/images/mobile-app.svg"}
              alt="Hero Image"
              //   objectFit="cover"
              width={313}
              height={626}
            />
            {/* </div> */}
          </div>
        </div>

        {/* Right content */}

        <div>
          <h2>Rewarding Your Every Step Of Financial journey</h2>

          <p className="text-foreground/80 text-lg mb-10">
            {" "}
            We have your back! You can count on us too. We want to give you the
            freedom of opening a save and secure savings and investment account
            with ₦0.
          </p>

          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="grid w-full grid-cols-12 gap-5">
                <div className="size-12 bg-primary/10 rounded-lg flex items-center justify-center lg:col-span-1 col-span-2 mr-10">
                  {feature.icon}
                </div>
                <div className="lg:col-span-11 col-span-10">
                  <p className="text-foreground/80 text-lg ">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Button variant="primary" className="mt-8">
            Try For Free
          </Button>
        </div>
      </div>
    </section>
  );
};
