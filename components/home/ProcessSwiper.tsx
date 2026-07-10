"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { createSwiper } from "@/lib/swiper-loader";

const steps = [
  {
    icon: "icon1.svg",
    title: "Application Preparation",
    desc: "We assist in meticulously preparing your trademark application, ensuring accuracy and adherence to legal requirements for a seamless filing experience.",
  },
  {
    icon: "icon2.svg",
    title: "Filing and Examination",
    desc: "We manage the entire submission process, liaising with authorities on your behalf. Expert examination services guarantee your application meets all criteria for successful processing.",
  },
  {
    icon: "icon3.svg",
    title: "Approval and Protection",
    desc: "Upon approval, your trademark gains legal protection. We provide comprehensive guidance on utilizing and safeguarding your registered trademark.",
  },
];

export default function ProcessSwiper() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || initialized.current) return;

    let swiperInstance: { destroy: () => void } | null = null;
    let cancelled = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || initialized.current) return;
        initialized.current = true;

        void (async () => {
          const { Autoplay, Pagination } = await import("swiper/modules");
          if (cancelled) return;

          swiperInstance = await createSwiper(element, [Autoplay, Pagination], {
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
              delay: 2000,
              disableOnInteraction: false,
            },
            pagination: {
              el: element.querySelector(".process-pagination"),
              clickable: true,
            },
            breakpoints: {
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1536: { slidesPerView: 2 },
              1920: { slidesPerView: 3 },
            },
          });
          observer.disconnect();
        })();
      },
      { rootMargin: "120px" },
    );

    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      swiperInstance?.destroy();
    };
  }, []);

  return (
    <div ref={containerRef} className="swiper processSwiper 4xl:ps-16!">
      <div className="swiper-wrapper">
        {steps.map((step, index) => (
          <div key={step.title} className="swiper-slide">
            <article className="px-7 py-8 pt-10 bg-white rounded-lg border hover:border-primary border-transparent hover:shadow-[0px_4px_4px_rgb(0,0,0,0.1)]">
              <div className="flex flex-col gap-2">
                <Image
                  loading="lazy"
                  src={`/assets/images/icons/${step.icon}`}
                  alt={`Process step ${index + 1}`}
                  width={80}
                  height={80}
                  className="object-contain mb-4"
                />
                <span className="text-[clamp(16px,2vw,18px)] text-black block font-poppins font-bold">
                  {index + 1}. {step.title}
                </span>
              </div>
              <p className="mt-4 mb-0 text-[clamp(16px,2vw,16px)] leading-relaxed">
                {step.desc}
              </p>
            </article>
          </div>
        ))}
      </div>
      <div className="process-pagination mt-8 flex justify-center" />
    </div>
  );
}
