"use client";

import { Marquee } from "@/components/magicui/marquee";
import Image from "next/image";

const logos = [
  { name: "Google", src: "/icons/google.png" },
  { name: "Microsoft", src: "/icons/microsoft.png" },
  { name: "Amazon", src: "/icons/amazon.png" },
  { name: "Meta", src: "/icons/meta.png" },
  { name: "Netflix", src: "/icons/netflix.png" },
  { name: "Apple", src: "/icons/apple.png" },
];

const LogoCard = ({ src, name }: { src: string; name: string }) => (
  <div className="flex items-center justify-center w-32 h-32 p-4">
    <Image
      src={src}
      alt={name}
      width={64}
      height={64}
      className="object-contain transition"
    />
  </div>
);

export default function MarqueeDemo() {
  return (
    <div className="relative w-full overflow-hidden  py-8">
      <Marquee pauseOnHover className="[--duration:20s]">
        {logos.map((logo) => (
          <LogoCard key={logo.name} {...logo} />
        ))}
      </Marquee>

      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {logos.map((logo) => (
          <LogoCard key={logo.name} {...logo} />
        ))}
      </Marquee>
    </div>
  );
}
