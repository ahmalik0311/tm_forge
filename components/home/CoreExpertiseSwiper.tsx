"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { createSwiper } from "@/lib/swiper-loader";

const services = [
  {
    image: "trademark-registration.webp",
    title: "Trademark Registration",
    desc: "At Trademark Forge, we specialize in the art and science of Trademark Registration in the USA, providing meticulous Trademark Registration Services tailored to your unique business needs.",
  },
  {
    image: "trademark-renewal.webp",
    title: "Comprehensive Search",
    desc: "Explore the expertise of Trademark Forge, where our commitment to meticulous Comprehensive Search Services ensures your trademark journey is seamless and secure.",
  },
  {
    image: "trademark-monitoring.webp",
    title: "Trademark Monitoring",
    desc: "Delve into the expertise of Trademark Forge, where our dedication to vigilant Trademark Monitoring Services ensures your brand's protection remains steadfast and unwavering.",
  },
  {
    image: "abandoned-trademark-refiling.webp",
    title: "Amazon Brand Registry",
    desc: "Explore the specialized expertise of Trademark Forge, your key to seamless Amazon Brand Registry Services, ensuring your brand's presence on the world's largest online marketplace is secure and flourishing.",
  },
  {
    image: "trademark-registration.webp",
    title: "Copyright Registration",
    desc: "Trademark Forge proudly offers specialized expertise in Copyright Registration, ensuring your artistic endeavours are protected and prosper in the digital landscape.",
  },
];

export default function CoreExpertiseSwiper() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const initialized = useRef(false);

  useEffect(() => {
    const element = containerRef.current;
    const wrapper = wrapperRef.current;
    if (!element || !wrapper || initialized.current) return;

    let cancelled = false;
    const handlePrev = () => swiperRef.current?.slidePrev();
    const handleNext = () => swiperRef.current?.slideNext();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || initialized.current) return;
        initialized.current = true;

        void (async () => {
          const { Autoplay, Scrollbar } = await import("swiper/modules");
          if (cancelled) return;

          const swiper = await createSwiper(element, [Autoplay, Scrollbar], {
            slidesPerView: 1.2,
            spaceBetween: 25,
            loop: false,
            speed: 500,
            scrollbar: {
              el: wrapper.querySelector(".coreExpScrollbar"),
              draggable: true,
              hide: false,
            },
            autoplay: {
              delay: 2000,
              disableOnInteraction: false,
            },
            breakpoints: {
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 3.8 },
            },
          });

          swiperRef.current = swiper;
          prevBtnRef.current?.addEventListener("click", handlePrev);
          nextBtnRef.current?.addEventListener("click", handleNext);
          observer.disconnect();
        })();
      },
      { rootMargin: "120px" },
    );

    observer.observe(element);

    return () => {
      cancelled = true;
      observer.disconnect();
      prevBtnRef.current?.removeEventListener("click", handlePrev);
      nextBtnRef.current?.removeEventListener("click", handleNext);
      swiperRef.current?.destroy();
      swiperRef.current = null;
    };
  }, []);

  return (
    <div ref={wrapperRef}>
      <div ref={containerRef} className="swiper coreExpSlide 4xl:mt-10 mt-6">
        <div className="swiper-wrapper">
          {services.map((service) => (
            <div
              key={service.title}
              className="swiper-slide bg-[#F2E4E4] hover:bg-primary transition-all group rounded-[5px] h-full overflow-hidden"
            >
              <div className="rounded-[5px] overflow-hidden">
                <Image
                  loading="lazy"
                  src={`/assets/images/experties/${service.image}`}
                  alt={service.title}
                  className="w-full 4xl:h-[360px] h-60 object-cover transition-all duration-500 group-hover:-translate-y-2 group-hover:scale-105"
                  width={400}
                  height={360}
                />
              </div>
              <div className="4xl:py-11 py-7 4xl:px-7 px-4">
                <span className="4xl:text-2xl text-lg font-bold transition-all text-black group-hover:text-white">
                  {service.title}
                </span>
                <p className="4xl:text-lg text-sm transition-all text-black group-hover:text-white mb-0 pb-0 font-light">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="container lg:px-0!">
        <div className="flex gap-4 justify-between items-center 4xl:mt-11 mt-7">
          <button
            ref={prevBtnRef}
            type="button"
            aria-label="Previous slide"
            className="group 4xl:size-[43px] size-9 border-2 border-primary flex justify-center items-center rounded-full transition-all hover:bg-primary"
          >
            <Image
              loading="lazy"
              src="/assets/images/icons/right-arrow.webp"
              alt=""
              className="4xl:w-2.5 w-2 transition-all group-hover:invert-100 group-hover:brightness-[0.2]"
              width={10}
              height={10}
            />
          </button>
          <div className="coreExpScrollbar flex-1 h-2.5 bg-[#E8DADA] rounded-full" />
          <button
            ref={nextBtnRef}
            type="button"
            aria-label="Next slide"
            className="group 4xl:size-[43px] size-9 border-2 border-primary flex justify-center items-center rounded-full transition-all hover:bg-primary"
          >
            <Image
              loading="lazy"
              src="/assets/images/icons/left-arrow.webp"
              alt=""
              className="4xl:w-2.5 w-2 transition-all group-hover:invert-100 group-hover:brightness-[0.2]"
              width={10}
              height={10}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
