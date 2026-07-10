import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const usefulLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

const serviceLinks = [
  { title: "Trademark Registration", href: "/trademark-registration" },
  { title: "Copyright Registration", href: "/copyright-registration" },
  { title: "Company Formation", href: "/company-formation" },
  { title: "Amazon Brand Registry", href: "/amazon-brand-registry" },
  {
    title: "Comprehensive Trademark Search",
    href: "/comprehensive-trademark-search",
  },
];

const socialLinks = [
  {
    href: siteConfig.facebook,
    icon: "/assets/images/icons/fb-white.svg",
    label: "Facebook",
  },
  {
    href: siteConfig.instagram,
    icon: "/assets/images/icons/insta-white.svg",
    label: "Instagram",
  },
  {
    href: siteConfig.linkedin,
    icon: "/assets/images/icons/linkd-white.svg",
    label: "LinkedIn",
  },
];

function FooterDivider() {
  return (
    <div className="hidden xl:flex items-center justify-center self-stretch mx-6 2xl:mx-8">
      <div className="divider h-[85%]" />
    </div>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-banner relative py-[clamp(40px,7vw,100px)] pb-7 lg:pb-0">
      <div className="container 4xl:max-w-[1920px] mx-auto">
        <div className="flex flex-wrap lg:flex-nowrap justify-between gap-8 xl:gap-5 2xl:gap-8 4xl:gap-0">
          <div className="w-full lg:w-3/12 xl:w-3/12 4xl:w-4/12">
            <div className="max-w-[330px]">
              <Image
                src="/assets/images/logo/logo-white.webp"
                alt="Trademark Forge logo"
                width={355}
                height={49}
                className="h-auto w-full max-w-[355px] object-contain mb-7"
              />
              <p className="font-light text-white 4xl:text-xl leading-normal mb-0">
                Empowering Brands, Securing Futures. Trademark Forge - Your
                Trusted Partner in Intellectual Property Protection.
              </p>
              <ul className="flex items-center gap-2 flex-wrap mt-5">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full size-[40px] flex items-center justify-center hover:bg-primary transition-all"
                      aria-label={social.label}
                    >
                      <Image
                        src={social.icon}
                        alt={social.label}
                        width={34}
                        height={34}
                        className="object-contain"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="w-full lg:w-9/12 2xl:w-9/12 4xl:w-8/12">
            <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-0">
              <div className="min-w-[145px]">
                <span className="text-white text-base lg:text-lg 2xl:text-[20px] 4xl:text-[24px] font-bold mb-5 md:mb-7 font-poppins block">
                  Useful Links
                </span>
                <ul className="space-y-3">
                  {usefulLinks.map((link) => (
                    <li
                      key={link.href}
                      className="text-white hover:text-primary transition-all text-[clamp(14px,1vw,18px)] font-light font-poppins"
                    >
                      <Link href={link.href}>{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <FooterDivider />

              <div className="min-w-[200px]">
                <span className="text-white text-base lg:text-lg 2xl:text-[20px] 4xl:text-[24px] font-bold mb-5 md:mb-7 font-poppins block">
                  Our Services
                </span>
                <ul className="space-y-3">
                  {serviceLinks.map((link) => (
                    <li
                      key={link.href}
                      className="text-white hover:text-primary transition-all text-[clamp(14px,1vw,18px)] font-light font-poppins"
                    >
                      <Link href={link.href}>{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              <FooterDivider />

              <div className="w-full max-w-[350px] 2xl:max-w-[492px]">
                <span className="text-white text-base lg:text-lg 2xl:text-[20px] 4xl:text-[24px] font-bold mb-5 md:mb-7 font-poppins block">
                  Contact Information
                </span>

                <div className="flex flex-col [&>div:not(:last-child)]:border-b [&>div:not(:last-child)]:border-white/80 [&>div:not(:last-child)]:pb-4 [&>div:not(:last-child)]:mb-4">
                  <div className="flex items-start gap-3 max-w-[385px]">
                    <div className="bg-primary p-2 md:p-3 lg:p-2 rounded-full size-[31px] flex items-center justify-center flex-shrink-0 mt-1">
                      <Image
                        src="/assets/images/icons/call-white.svg"
                        width={18}
                        height={18}
                        alt="Phone"
                      />
                    </div>
                    <div>
                      <span className="text-white text-xs 2xl:text-[14px] block font-poppins font-light">
                        Phone Number:
                      </span>
                      <a
                        href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
                        className="font-bold text-white hover:text-primary text-[16px] md:text-sm 2xl:text-[18px] 4xl:text-[20px]"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 max-w-[385px]">
                    <div className="bg-primary p-2 md:p-3 lg:p-2 rounded-full size-[31px] flex items-center justify-center flex-shrink-0 mt-1">
                      <Image
                        src="/assets/images/icons/mail-white.svg"
                        width={18}
                        height={18}
                        alt="Email"
                      />
                    </div>
                    <div>
                      <span className="text-white text-xs 2xl:text-[14px] block font-poppins font-light">
                        Email Address:
                      </span>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-bold text-white hover:text-primary text-[16px] md:text-sm 2xl:text-[18px] 4xl:text-[20px] break-all"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="bg-primary p-2 md:p-3 lg:p-2 rounded-full size-[31px] flex items-center justify-center flex-shrink-0 mt-1">
                      <Image
                        src="/assets/images/icons/map-white.svg"
                        width={18}
                        height={18}
                        alt="Address"
                      />
                    </div>
                    <div>
                      <span className="text-white text-xs 2xl:text-[14px] block font-poppins font-light">
                        Address:
                      </span>
                      <span className="font-bold text-white text-[16px] md:text-sm 2xl:text-[18px] 4xl:text-[20px] block">
                        {siteConfig.address}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-5 lg:mt-20">
        <hr className="border-white/80 mb-5" />
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-4 pb-5">
          <p className="text-white font-poppins m-0 text-sm lg:text-[16px] text-center md:text-left">
            Copyright © {currentYear} {siteConfig.websiteName} All Rights
            Reserved.
          </p>

          <p className="text-white text-sm lg:text-[16px] m-0 text-center md:text-right">
            <Link
              href="/privacy-policy"
              className="text-white hover:text-primary transition-all"
            >
              Privacy Policy
            </Link>
            <span className="mx-2">|</span>
            <Link
              href="/terms-and-conditions"
              className="text-white hover:text-primary transition-all"
            >
              Terms and Conditions
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
