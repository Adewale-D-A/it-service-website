import Image from "next/image";
import partners from "@/statics/assets/partners.json";

export default function InfiniteScroll() {
  return (
    <div className="w-full scroll-container grayscale">
      <div className="w-full carousel-primary flex items-center gap-8">
        {partners.map(({ id, logo, name }) => (
          <div
            key={id}
            className={`w-full rounded-lg flex flex-col gap-5 text-grey_one-600 font-semibold`}
          >
            <Image
              src={logo}
              alt={name}
              height={300}
              width={300}
              className=" w-full h-full hover:scale-150 transition-all cursor-pointer"
            />
          </div>
        ))}
      </div>
      <div className="w-full carousel-primary carousel-secondary flex items-center gap-8">
        {partners.map(({ id, logo, name }) => (
          <div
            key={id}
            className={`w-full rounded-lg flex flex-col gap-5 text-grey_one-600 font-semibold`}
          >
            <Image
              src={logo}
              alt={name}
              height={300}
              width={300}
              className=" w-full h-full hover:scale-150 transition-all cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
