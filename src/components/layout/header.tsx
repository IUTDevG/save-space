import Image from "next/image";

export const Header = () => {
  return (
    <header  className="container mx-auto px-4">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo Section */}
          <div className="flex items-center w-20">
            <Image
              src="/images/logo.svg"
              alt="save space logo"
              className="object-contain "
              width={300}
              height={300}
            />
          </div>

          {/* navigation section  */}

          <nav className="hidden md:flex space-x-8">
            <a
              href="#home"
              className="text-foreground hover:text-primary font-medium"
            >
              Home
            </a>
            <a
              href="#save"
              className="text-foreground hover:text-primary font-medium"
            >
              Save
            </a>
            <a
              href="#business"
              className="text-foreground hover:text-primary font-medium"
            >
              Business
            </a>
            <a
              href="#blog"
              className="text-foreground hover:text-primary font-medium"
            >
              Blog
            </a>
            <a
              href="#contactUs"
              className="text-foreground hover:text-primary font-medium"
            >
              Contact us
            </a>
          </nav>

          {/* Auth buttons (login and register) */}

          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 border-primary text-primary rounded-lg hover:bg-primary/80 font-medium">
              Log In
            </button>
            <button className="px-4 py-2 bg-primary text-background rounded-lg hover:bg-background/80 font-medium">
              Log In
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
