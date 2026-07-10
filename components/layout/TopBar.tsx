import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function TopBar() {
  return (
    <div className="border-b border-b-gray-700 py-2 4xl:py-[22px]">
      <div className="container-fluid 4xl:max-w-[1920px] mx-auto">
        <div className="grid grid-cols-2">
          <div className="flex items-center gap-2 lg:gap-5 4xl:gap-22">
            <div className="flex items-center gap-2 text-black">
              <a
                href={`tel:${siteConfig.phone}`}
                className="lg:select-none lg:pointer-events-none flex-shrink-0"
              >
                <Image
                  src="/assets/images/icons/call.svg"
                  alt="Phone"
                  width={33}
                  height={33}
                  className="object-contain h-auto w-[25px] 2xl:w-[33px]"
                />
              </a>
              <div className="lg:flex items-center gap-2 hidden text-[14px] 4xl:text-[18px]">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="font-normal text-nowrap hover:text-primary transition-all font-poppins"
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 text-black text-[14px] 4xl:text-[18px]">
              <a
                href={`mailto:${siteConfig.email}`}
                className="lg:select-none lg:pointer-events-none flex-shrink-0"
              >
                <Image
                  src="/assets/images/icons/mail.svg"
                  alt="Email"
                  width={33}
                  height={33}
                  className="object-contain h-auto w-[25px] 2xl:w-[33px]"
                />
              </a>
              <div className="lg:flex items-center gap-2 hidden">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-normal text-nowrap hover:text-primary transition-all font-poppins"
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 lg:gap-3">
            <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer">
              <Image
                src="/assets/images/icons/fb.svg"
                alt="Facebook"
                width={34}
                height={34}
                className="object-contain h-auto w-[25px] 2xl:w-[34px] hover:transform hover:scale-105 transition-all duration-300"
              />
            </a>
            <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">
              <Image
                src="/assets/images/icons/insta.svg"
                alt="Instagram"
                width={34}
                height={34}
                className="object-contain h-auto w-[25px] 2xl:w-[34px] hover:transform hover:scale-105 transition-all duration-300"
              />
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer">
              <Image
                src="/assets/images/icons/linkd.svg"
                alt="LinkedIn"
                width={34}
                height={34}
                className="object-contain h-auto w-[25px] 2xl:w-[34px] hover:transform hover:scale-105 transition-all duration-300"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
