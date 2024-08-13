import Image from "next/image";
import partners from "@/statics/assets/partners.json";

export default function InfiniteScroll() {
  return (
    <div className="w-full wrapper grayscale max-w-screen-xl relative h-52 overflow-hidden">
      {partners.map(({ id, logo, name }, index) => (
        <div
          className={`item item${index + 1} absolute`}
          key={id}
          style={
            {
              "--delay": `calc(30s / ${partners?.length} * (${
                partners?.length
              } - ${index + 1}) * -1)`,
              "--max": `max(calc(100px * ${partners?.length}), 100%)`,
            } as any
          }
        >
          <Image
            src={logo}
            alt={name}
            height={300}
            width={300}
            className={`w-full h-16 aspect-square object-contain `}
          />
        </div>
      ))}
    </div>
  );
}
