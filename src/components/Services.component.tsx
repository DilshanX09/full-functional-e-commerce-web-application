import { FaDiscord, FaGithub, FaXTwitter, FaEnvelope } from "react-icons/fa6";

const ServicesComponent = () => {
  const communityLinks = [
    {
      icon: FaDiscord,
      title: "Discord",
      description:
        "Hang out with fellow sound enthusiasts, share your studio setups, and get real-time gear recommendations.",
      action: "Join",
    },
    {
      icon: FaGithub,
      title: "Github",
      description:
        "Love what we're building? Check out our repo, squash some bugs, and help us fine-tune the platform.",
      action: "Join",
    },
    {
      icon: FaXTwitter,
      title: "X / Twitter",
      description:
        "Follow us for new gear drops, flash sales, and daily tips to upgrade your sound experience.",
      action: "Follow",
    },
    {
      icon: FaEnvelope,
      title: "Email",
      description:
        "Got an issue with your order or need advice on a mixer? Hit us up, and our support team will get you sorted.",
      action: "Write",
    },
  ];

  return (
    <section className="my-20 w-full bg-[#1d1f25] text-white">
      <div className="container mx-auto py-10 lg:px-8 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr_0.8fr] lg:gap-0">
          <div className="lg:pr-10">
            <h2 className="mt-8 max-w-sm text-4xl font-inter-bold leading-[1.05] tracking-tight text-white sm:text-5xl">
              Join the Sound Crafters Crew
            </h2>
          </div>

          {communityLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`pt-2 ${index > 0 ? "lg:border-l lg:border-white/10 lg:pl-6" : "lg:pl-6"}`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1d1f25]">
                  <Icon className="text-lg" />
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.22em] text-white/45">
                  {item.title}
                </p>
                <p className="mt-3 max-w-[12rem] text-sm text-white/78">
                  {item.description}
                </p>
                <button
                  type="button"
                  className="mt-5 inline-flex text-sm font-inter-medium text-white transition-colors hover:text-white/70"
                >
                  {item.action} <span className="ml-1 text-white">→</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesComponent;
