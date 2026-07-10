import Image from "next/image";

const logos = Array.from({ length: 15 }, (_, index) => index + 1);

export function LogoMarquee() {
  const track = [...logos, ...logos];

  return (
    <div className="logo-marquee overflow-hidden mt-6">
      <div className="logo-marquee-track flex items-center gap-5 [&_img]:brightness-0 [&_img]:invert">
        {track.map((num, index) => (
          <div
            key={`logo-${num}-${index}`}
            className="logo-marquee-item shrink-0 flex justify-center items-center px-2"
          >
            <Image
              loading="lazy"
              src={`/assets/images/logo/${num}.webp`}
              alt={`Partner logo ${num}`}
              className="mx-auto h-auto hover:scale-105 transition-transform duration-300"
              width={200}
              height={90}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
