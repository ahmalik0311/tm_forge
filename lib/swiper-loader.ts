import type { SwiperModule } from "swiper/types";

let swiperCtorPromise: Promise<typeof import("swiper").default> | null = null;
let cssLoaded = false;

function loadSwiperCss() {
  if (cssLoaded || typeof document === "undefined") return;
  cssLoaded = true;
  void import("swiper/css");
}

export async function getSwiperConstructor() {
  loadSwiperCss();
  swiperCtorPromise ??= import("swiper").then((mod) => mod.default);
  return swiperCtorPromise;
}

export async function createSwiper(
  element: HTMLElement,
  modules: SwiperModule[],
  options: Record<string, unknown>,
) {
  const Swiper = await getSwiperConstructor();
  return new Swiper(element, { modules, ...options });
}
