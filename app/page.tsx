"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { LogoMarquee } from "@/components/home/LogoMarquee";
import { LiveChatButton } from "@/components/ui/LiveChatButton";

const ProcessSwiper = dynamic(() => import("@/components/home/ProcessSwiper"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[280px] rounded-lg bg-white/60 animate-pulse" />
  ),
});

const CoreExpertiseSwiper = dynamic(
  () => import("@/components/home/CoreExpertiseSwiper"),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[360px] rounded-lg bg-[#F2E4E4] animate-pulse" />
    ),
  },
);

type FaqItem = {
  question: string;
  answer: string;
};

// Counter Component with animation
function AnimatedCounter({
  target,
  suffix = "",
  duration = 2000,
}: {
  target: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => {
      if (counterRef.current) {
        observer.unobserve(counterRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const startValue = 0;
    const endValue = target;

    const animateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentValue = Math.floor(
        easeOutQuart * (endValue - startValue) + startValue,
      );

      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animateCounter);
      }
    };

    requestAnimationFrame(animateCounter);
  }, [isVisible, target, duration]);

  return (
    <span
      ref={counterRef}
      className="counter text-white font-poppins text-3xl lg:text-2xl 2xl:text-4xl 4xl:text-[40px] font-bold 4xl:ps-3 text-start block mb-2"
    >
      {count}
      {suffix}
    </span>
  );
}

// Stats Component
function Stats() {
  const stats = [
    { target: 16, suffix: "K+", label: "Brands Protected Worldwide" },
    { target: 20, suffix: "K+", label: "Successful Registrations" },
    { target: 56, suffix: "K+", label: "Trusted Partnerships" },
    { target: 99, suffix: "%", label: "Satisfied Clients" },
    { target: 10, suffix: "+", label: "Years of Experience" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-5 gap-y-5 mt-10 4xl:px-[43px] py-6 px-1 2xl:py-9 bg-primary xl:rounded-full">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`relative flex flex-col justify-center items-center 4xl:max-w-[335px] ${
            index === 4 ? "col-span-2 xl:col-span-1" : ""
          }`}
        >
          <AnimatedCounter target={stat.target} suffix={stat.suffix} />
          <small className="font-poppins text-[11px] lg:text-sm 2xl:text-base font-normal text-white">
            {stat.label}
          </small>
          {index < stats.length - 1 && (
            <div className="hidden xl:block absolute top-1/2 -translate-y-1/2 right-0">
              <div className="stats-divider"></div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// Accordion Component
function Accordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div id="faqAccordion" className="max-w-191.5">
      <h2 className="section-title mb-4 max-w-fit text-primary">FAQs</h2>
      <p className="4xl:text-xl text-base">
        Find detailed answers to common queries about trademark registration,
        protection, and our services.
      </p>
      {items.map((faq, index) => (
        <div key={index} className="border-b border-[#ddb8b8]">
          <button
            type="button"
            className="group flex w-full items-start gap-5 py-3 xl:py-6 text-left"
            onClick={() => toggleAccordion(index)}
            aria-expanded={openIndex === index}
          >
            <span
              className={`mt-1 shrink-0 transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : "rotate-0"
              }`}
            >
              <svg
                className="size-4 xl:size-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
            <span className="flex-1 font-poppins font-bold text-[15px] leading-normal xl:text-base 2xl:text-xl">
              {faq.question}
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out ${
              openIndex === index
                ? "max-h-[500px] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="pb-6 pl-11 max-w-167.75 text-[#666] leading-normal xl:leading-7 text-[14px] xl:text-base 4xl:text-xl">
              {faq.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Helper components
function BannerBtn({
  text,
  btnClass = "",
  link = "/register",
}: {
  text: string;
  btnClass?: string;
  link?: string;
}) {
  return (
    <Link href={link} className={`btn btn-primary ${btnClass}`}>
      {text}
    </Link>
  );
}

export default function Home() {
  return (
    <div>
      {/* Hero Banner Section Start */}
      <section className="hero-banner relative flex flex-col justify-center items-center bg-white py-[clamp(40px,2vw,100px)] 4xl:py-[100px] pb-0!">
        <div className="container">
          <div className="row items-center justify-between">
            <div className="w-full xl:w-6/12 2xl:w-5/12 4xl:px-0">
              <h1 className="font-bold text-black text-[clamp(28px,2.9vw,48px)] inline-block font-poppins mb-5 capitalize">
                Looking For
                <br className="hidden 2xl:block" />
                Reliable{" "}
                <span className="text-primary">Trademark Registration</span>
                Service?
              </h1>
              <p className="max-w-[722px] 4xl:text-[18px] font-light">
                File a trademark effortlessly with Trademark Forge, ensuring
                your brand's protection without any hassle.
              </p>
              <ul className="flex flex-col gap-1 lg:mb-4 [&>li]:text-[clamp(14px,1.25vw,16px)] [&>li]:font-light 4xl:[&>li]:text-[18px]">
                <li className="flex items-start lg:items-center gap-2">
                  <Image
                    src="/assets/images/icons/check.svg"
                    alt="check icon"
                    width={17}
                    height={17}
                    className="object-contain"
                  />
                  Reliable and efficient trademark registration services.
                </li>
                <li className="flex items-start lg:items-center gap-2">
                  <Image
                    src="/assets/images/icons/check.svg"
                    alt="check icon"
                    width={17}
                    height={17}
                    className="object-contain"
                  />
                  File a trademark effortlessly with our platform.
                </li>
                <li className="flex items-start lg:items-center gap-2">
                  <Image
                    src="/assets/images/icons/check.svg"
                    alt="check icon"
                    width={17}
                    height={17}
                    className="object-contain"
                  />
                  Safeguard your brand's identity and reputation.
                </li>
              </ul>
              <div className="flex items-end lg:gap-3 gap-1 mt-5">
                <BannerBtn text="Register Now" />
                <LiveChatButton text="Live Chat" />
              </div>
            </div>
            <div className="lg:w-1/2 hidden xl:block text-end">
              <div className="hero-image">
                <Image
                  fetchPriority="high"
                  src="/assets/images/banners/home-hero.webp"
                  alt="Hero Image"
                  width={682}
                  height={514}
                  className="w-[40vw] xl:w-[35vw] h-auto rounded-4xl ms-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full py-5">
          <div className="container 4xl:max-w-[1720px]! !px-0">
            <Stats />
          </div>
        </div>
      </section>
      {/* Hero Banner Section End */}

      {/* About Section Start */}
      <section className="relative">
        <div className="container">
          <div className="row items-center justify-between">
            <div className="w-full lg:w-6/12 4xl:px-0">
              <div className="div">
                <h2 className="section-title font-normal mb-5">
                  Protecting Brands Through{" "}
                  <span className="text-primary font-bold">
                    Trusted Trademark Registration
                  </span>{" "}
                  Solutions
                </h2>
                <p className="max-w-197.5 text-center lg:text-start">
                  At Trademark Forge, we help businesses, entrepreneurs, and
                  startups protect their brands with reliable trademark
                  registration and intellectual property services. From
                  comprehensive trademark searches to filing, monitoring, and
                  ongoing support, our experienced team simplifies every step of
                  the process.
                </p>
                <p className="max-w-197.5 text-center lg:text-start">
                  We are committed to delivering efficient, affordable, and
                  transparent solutions that secure your brand identity,
                  strengthen your legal rights, and provide lasting confidence
                  for future business growth.
                </p>
                <div className="flex items-end lg:gap-3 gap-1 mt-5 justify-center lg:justify-start">
                  <BannerBtn text="Register Now" />
                  <LiveChatButton text="Live Chat" btnClass="btn btn-black" />
                </div>
              </div>
            </div>
            <div className="w-full lg:w-6/12 hidden lg:block 4xl:px-0">
              <Image
                loading="lazy"
                src="/assets/images/about/about1.webp"
                alt="about image"
                className="h-auto w-[46vw]"
                width={897}
                height={690}
              />
            </div>
          </div>
        </div>
      </section>
      {/* About Section End */}

      {/* Logo Section Section Start */}
      <section className="bg-primary">
        <div className="container text-center">
          <h2 className="section-title text-white max-w-fit mb-3">
            Check Out Recently Trademarked Companies By Trademark Forge.
          </h2>
          <p className="text-white 4xl:text-xl text-base">
            Explore our latest successes and discover the recently trademarked
            companies entrusted to Trademark Forge.
          </p>
          <LogoMarquee />
          <p className="text-white 4xl:text-xl text-base mt-10">
            From startups to established enterprises, our commitment to securing
            intellectual property shines through in each trademarked brand.
          </p>
        </div>
      </section>
      {/* Logo Section Section End */}

      {/* Steps Section Section Start */}
      <section className="steps-section">
        <div className="container">
          <div className="row items-center">
            <div className="w-full lg:w-5/12 4xl:w-4/12 4xl:px-0">
              <div className="div">
                <h2 className="section-title mb-5">
                  Register Your <span className="text-primary">Trademark</span>{" "}
                  In 3 Steps.
                </h2>
                <p className="max-w-197.5 text-center lg:text-start">
                  Follow three streamlined steps designed for your convenience
                  and ensure comprehensive protection for your brand.
                </p>
              </div>
            </div>
            <div className="w-full lg:w-7/12 4xl:w-8/12 4xl:px-0">
              <ProcessSwiper />
            </div>
          </div>
        </div>
      </section>
      {/* Steps Section Section End */}

      {/* Packages Section Start */}
      <section>
        <div className="container 4xl:max-w-[1527px]!">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="section-title font-light mb-5 max-w-fit lg:text-center">
              Take a Sneak Peek At{" "}
              <span className="text-primary font-bold">Our Affordable</span>{" "}
              Solutions to Secure Your Brand.
            </h2>
            <p className="font-light mb-10 lg:text-center">
              At Trademark Forge, we offer budget-friendly options without
              compromising on the quality and thoroughness of our services.
            </p>
          </div>

          <div className="row items-stretch justify-center">
            {[
              {
                name: "Basic",
                price: "$45",
                desc: "Secure your Trademark Registration serial number within just 8-10 days.",
                features: [
                  "Direct-hit Search.",
                  "Case Review.",
                  "Case Preparation.",
                  "Case Filing.",
                ],
                badge: null,
              },
              {
                name: "Standard",
                price: "$145",
                desc: "Secure your trademark registration serial number within just 4-5 days",
                features: [
                  "Direct-hit Search.",
                  "Case Review.",
                  "Refusal Risk Meter By Experts.",
                  "Case Preparation.",
                  "Case Filing.",
                  "Trademark Alert.",
                  "Trademark Secured.",
                  "100% Satisfaction Guarantee",
                  "Trademark Monitoring.",
                  "Complete Documentation",
                ],
                badge: "Most Popular",
              },
              {
                name: "Premium",
                price: "$245",
                desc: "Secure your Trademark Registration serial number within just 24 to 48hrs.",
                features: [
                  "Direct-hit Search.",
                  "Federal E-Filing.",
                  "Case Review (Attorney Service).",
                  "Case Preparation.",
                  "Case Filing By Attorney.",
                  "Trademark Alert.",
                  "Trademark Secured.",
                  "Trademark Monitoring (For 12 Months).",
                  "Complete Documentation.",
                  "Complimentary Cease & Desist Letter.",
                  "Complete Documentation.",
                  "Dedicated Case Manager.",
                  "100% Approval Guarantee.",
                  "Fast Track 24 Hrs Service Included.",
                ],
                badge: "Recommended",
              },
            ].map((pkg, index) => (
              <div
                key={index}
                className="w-full md:w-6/12 lg:w-4/12 flex justify-center 4xl:px-0 relative group"
              >
                <div className="border-2 border-primary relative rounded-lg px-5 lg:px-8 py-7 max-w-106.75 2xl:max-w-116.75 group hover:bg-primary transition-all duration-300 hover:shadow-[0px_4px_4px_rgb(0,0,0,0.1)] transform hover:-translate-y-2 h-full flex flex-col">
                  {pkg.badge && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary border border-primary transition-all group-hover:bg-white group-hover:border-primary group-hover:text-primary text-white px-5 py-2 rounded-full text-sm font-bold">
                      {pkg.badge}
                    </div>
                  )}
                  <div>
                    <span className="font-poppins text-[22px] text-primary block font-bold group-hover:text-white mt-5">
                      {pkg.name}
                    </span>
                    <div className="flex gap-1 items-baseline">
                      <span className="font-poppins text-[56px] text-primary block font-bold group-hover:text-white">
                        {pkg.price}
                      </span>
                      <small className="font-poppins text-black block font-normal group-hover:text-white">
                        +Federal filing fees
                      </small>
                    </div>
                    <p className="border-b border-primary pb-8 group-hover:text-white group-hover:border-white">
                      {pkg.desc}
                    </p>
                    <ul className="flex flex-col gap-4 [&>li]:text-[clamp(14px,1.25vw,16px)] [&>li]:font-normal my-8 max-h-60 overflow-y-scroll">
                      {pkg.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2 4xl:gap-5 group-hover:text-white"
                        >
                          <Image
                            src="/assets/images/icons/check.svg"
                            alt="check icon"
                            width={21}
                            height={21}
                            className="object-contain mt-1 text-primary group-hover:text-primary group-hover:bg-white rounded-full"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex items-end lg:gap-3 gap-1 justify-center lg:justify-start flex-wrap mt-auto">
                    <BannerBtn
                      text="Register Now"
                      btnClass="bg-primary text-white px-5 2xl:px-8 py-[10px] font-extrabold text-[13px] 4xl:text-xl group-hover:bg-white group-hover:text-primary rounded-4xl border-white uppercase"
                    />
                    <LiveChatButton text="Live Chat" btnClass="btn btn-black" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Packages Section End */}

      {/* CTA 1 Section Start */}
      <section className="bg-primary text-center">
        <div className="container">
          <div className="flex justify-center">
            <div className="w-full max-w-3xl">
              <h2 className="text-[clamp(28px,3.5vw,68px)] font-bold text-white">
                USPTO Trademark Filing In Just $45 With Trademark Forge.
              </h2>
              <p className="text-white 4xl:text-xl text-base">
                Secure your brand's future affordably and effortlessly. Take the
                first step towards protecting your intellectual property today.
              </p>
              <div className="flex items-end lg:gap-3 gap-1 mt-5 justify-center">
                <BannerBtn text="Register Now" btnClass="btn btn-black" />
                <LiveChatButton text="Live Chat" btnClass="btn-outline-white" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA 1 Section End */}

      {/* Core Expertise Section Start */}
      <section>
        <div className="4xl:ps-[113px] lg:ps-21.25 ps-4 pe-4 4xl:pe-0">
          <h2 className="font-bold text-[clamp(30px,2.2vw,42px)]">
            Our Core Expertise
          </h2>
          <p className="4xl:text-lg text-base">
            Our practice areas are focused on protecting and strengthening your
            brand at every stage of growth.
          </p>
          <CoreExpertiseSwiper />
        </div>
      </section>
      {/* Core Expertise Section End */}

      {/* Cta 2 Section Start */}
      <section className="cta2-section">
        <div className="container">
          <div className="row items-center lg:items-end">
            <div className="w-full lg:w-5/12 hidden xl:block">
              <Image
                loading="lazy"
                src="/assets/images/banners/cta-boys.webp"
                alt="cta boys"
                width={724}
                height={499}
                className="h-auto mt-auto"
              />
            </div>
            <div className="w-full xl:w-7/12 py-10">
              <div className="text-center xl:text-start">
                <span className="bg-white text-primary font-bold px-8 py-1 rounded-full 4xl:text-[28px] text-lg">
                  OUR SUCCESS
                </span>
                <h2 className="4xl:text-[65px] lg:text-[50px] mt-3 text-3xl font-bold text-white uppercase">
                  Our Achievements Speak For Us
                </h2>
                <p className="4xl:text-xl lg:text-base text-sm text-white 4xl:pe-30 xl:pe-25 text-center xl:text-start">
                  Behind every achievement lies dedication, expertise, and
                  trust. At Trademark Forge, our track record is a testament to
                  our commitment. Let our accomplishments speak for the
                  exceptional services, unwavering support, and successful
                  outcomes we deliver to our clients. Your brand's success story
                  begins with us.
                </p>
                <div className="flex items-end lg:gap-3 gap-2 mt-5 justify-center xl:justify-start">
                  <BannerBtn text="Register Now" />
                  <LiveChatButton
                    text="Live Chat"
                    btnClass="btn-outline-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Cta 2 Section End */}

      {/* Contact Us Section Start */}
      <section className="py-17">
        <div className="container 4xl:me-[80px]!">
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-10 4xl:gap-0 items-start">
            <Accordion
              items={[
                {
                  question: "How Do I Trademark My Brand Name?",
                  answer:
                    "Trademarking your brand name involves filing a trademark application with the USPTO (United States Patent and Trademark Office). Our expert team at Trademark Forge can guide you through the process, ensuring a seamless and successful trademark registration for your brand.",
                },
                {
                  question:
                    "What Is the Difference Between Trademarking a Name and a Logo?",
                  answer:
                    "Trademarking a name protects the textual representation of your brand, while trademarking a logo safeguards the visual design. It is also possible to register both a name and a logo together for comprehensive brand protection.",
                },
                {
                  question: "Can I Register My Brand Name Online?",
                  answer:
                    "You can register your brand name online through our efficient trademark registration service. We handle the entire process, making trademark registration hassle-free and convenient.",
                },
                {
                  question:
                    "What Is Amazon Brand Registry, and How Does It Benefit My Business?",
                  answer:
                    "Amazon Brand Registry is a program that helps brand owners protect their registered trademarks on Amazon. It provides powerful tools to enhance brand protection, including proprietary text and image search, predictive automation, and increased authority over product listings.",
                },
              ]}
            />

            <div className="bg-primary rounded-[20px] 4xl:py-20 lg:py-10 py-5 4xl:px-16 lg:px-10 px-5 text-center xl:text-start">
              <h2 className="text-[clamp(28px,2.9vw,50px)] text-white font-bold">
                Contact Us
              </h2>
              <p className="text-white 4xl:text-lg lg:text-base text-sm mt-4">
                Fill out the form below to receive a free and confidential
                initial consultation
              </p>
              <form className="mt-6 space-y-3 xl:space-y-5 contntStyle lpForm">
                <input
                  type="text"
                  className="name rounded-[5px] 4xl:text-lg lg:text-base text-sm bg-white text-[#45484A] w-full 4xl:h-[62px] lg:h-13 h-9 px-5 focus:outline-none"
                  placeholder="Enter Your Name"
                  name="name"
                  required
                />
                <input
                  type="email"
                  className="email rounded-[5px] 4xl:text-lg lg:text-base text-sm bg-white text-[#45484A] w-full 4xl:h-[62px] lg:h-13 h-9 px-5 focus:outline-none"
                  placeholder="Enter Your Email"
                  name="email"
                />
                <input
                  type="text"
                  className="phone rounded-[5px] 4xl:text-lg lg:text-base text-sm bg-white text-[#45484A] w-full 4xl:h-[62px] lg:h-13 h-9 px-5 focus:outline-none"
                  placeholder="Enter Your Phone Number"
                  name="phone"
                />
                <textarea
                  className="message rounded-[5px] 4xl:text-lg lg:text-base text-sm bg-white text-[#45484A] w-full 4xl:h-[160px] lg:h-30 h-25 px-5 py-3 focus:outline-none"
                  placeholder="Enter Your Message"
                  name="message"
                  required
                ></textarea>
                <div
                  className="border border-danger my-2 bg-white p-1 rounded-2 text-danger mb-3 w-100"
                  style={{ display: "none" }}
                  id="errormsg"
                ></div>
                <button
                  type="button"
                  className="btn btn-black 4xl:text-[22px]! rounded-[5px] px-13 py-3 w-full xl:w-fit contactformsubmit"
                >
                  SEND YOUR MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Us Section End */}
    </div>
  );
}
