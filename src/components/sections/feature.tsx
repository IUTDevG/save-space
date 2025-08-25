import { UserRoundPlus, Users, Wallet, WalletCards } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: <UserRoundPlus className="text-primary" />,
    title: "Get Started",
    description: "Create a SaveSpace account to get started. It's free!",
  },
  {
    icon: <Wallet className="text-primary" />,
    title: "Secure Banking",
    description: "Link your bank account to your SaveSpace account. Don't worry, your details are safe with us.",
  },
  {
    icon: <WalletCards className="text-primary" />,
    title: "Automatic Savings",
    description: "Start saving! You don't have to worry about late payments, you can tell us to automatically save for you.",
  },
  {
    icon: <Users className="text-primary" />,
    title: "Group Savings",
    description: "Participate in thrifts (ajo, esusu and adashe) with your family and friends. Create a thrift plan and invite your friends to join you.",
  },
];

export const FeatureSection = () => {
  return (
    <section id="features" className="py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="relative flex justify-center lg:justify-start">
            <Image
              src="/images/mobile-app.svg"
              alt="SaveSpace Mobile App"
              width={313}
              height={626}
              className="max-w-full h-auto"
              priority
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Rewarding Your Every Step Of Financial Journey
            </h2>
            <p className="text-foreground/80 text-lg leading-relaxed">
              We have your back! You can count on us too. We want to give you the
              freedom of opening a safe and secure savings and investment account
              with ₦0.
            </p>
          </div>

          <div className="space-y-6 mb-8">
            {features.map((feature, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                  <p className="text-foreground/80 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Button variant="primary">
            Try For Free
          </Button>
        </div>
      </div>
    </section>
  );
};
