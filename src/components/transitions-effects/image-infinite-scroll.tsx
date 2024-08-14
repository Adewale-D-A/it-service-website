"use client";

import Image from "next/image";
import partners from "@/statics/assets/partners.json";
import { useEffect, useRef, useState } from "react";

export default function InfiniteScroll() {
  const refr = useRef() as any;
  const [elementNodes, setElementNodes] = useState<{
    nodesArray: { clientWidth: number }[];
    summedLength: number;
  }>({ nodesArray: [], summedLength: 0 });

  useEffect(() => {
    const nodes = refr?.current?.childNodes || [];
    const newArray = Array.from(nodes) as { clientWidth: number }[];
    const lengthArray = newArray?.map((a: any) => a.clientWidth);
    const summedLength = lengthArray?.reduce((a, b) => a + b);
    // console.log(refr?.current?.childNodes, newArray, lengthArray, summedLength);
    setElementNodes({ nodesArray: newArray, summedLength });
  }, [refr]);

  return (
    <div
      className="w-full wrapper grayscale max-w-screen-xl relative h-52 overflow-hidden "
      ref={refr}
    >
      {partners.map(({ id, logo, name }, index) => (
        <div
          className={`item  item${index + 1} absolute`}
          key={id}
          style={
            {
              // "--delay": `calc(30s / ${partners?.length} * (${
              //   partners?.length
              // } - ${index + 1}) * -1)`,
              // "--max": `max(calc(100px * ${partners?.length}), 100%)`,
              // width: `${elementNodes[index]?.clientWidth}px`,
              "--delay": `calc(50s / ${partners?.length} *(${
                partners?.length
              } - ${index + 1}) * -1) `,
              "--max": `max(calc(${elementNodes.summedLength}px * ${partners?.length} / 5), 100%)`,
              "---animate": `scrollLeft 50s linear infinite`,
            } as any
          }
        >
          <Image
            src={logo}
            alt={name}
            height={300}
            width={300}
            className={`w-full h-12`}
          />
        </div>
      ))}
    </div>
  );
}
