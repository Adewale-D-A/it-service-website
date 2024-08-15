"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import reviews from "@/statics/assets/testimonials.json";

const Testimonials = () => {
  const testimonialsTotalPgCnt =
    Math.ceil(reviews?.length / 1) < 1 ? 1 : Math.ceil(reviews?.length / 1);
  // testimonials sectin pagination states
  const [testimonialPgVisited, setTestimonialsPgVisited] = useState(0);
  const [testimonialCurrPg, setTestimonialCurrPg] = useState(1);

  // testimonials next function
  const showNextTestimonials = useCallback(() => {
    if (!(testimonialsTotalPgCnt <= testimonialCurrPg)) {
      setTestimonialCurrPg((prev) => prev + 1);
      setTestimonialsPgVisited((prev) => {
        return prev + 1;
      });
    }
  }, [testimonialsTotalPgCnt, testimonialCurrPg]);

  // testimonials next previous
  const showPrevTestimonials = useCallback(() => {
    if (!(testimonialPgVisited < 1)) {
      setTestimonialCurrPg((prev) => prev - 1);
      setTestimonialsPgVisited((prev) => {
        return prev - 1;
      });
    }
  }, [testimonialPgVisited]);

  return (
    <section className={`flex flex-col justify-center items-center`}>
      <div className="flex flex-col justify-center w-full border-l-4">
        <div className="w-full flex flex-col md:flex-row justify-between gap-10 items-stretch flex-wrap">
          {reviews
            ?.slice(testimonialPgVisited, testimonialPgVisited + 1)
            .map(({ id, name, image, position, comment }) => {
              return (
                <div
                  key={id}
                  className={`w-full flex-1 flex gap-2 rounded-lg justify-center flex-col px-5 md:px-10 bg-white`}
                >
                  <div className=" flex items-center gap-4 ">
                    <Image
                      src={image}
                      alt={name}
                      height={500}
                      width={500}
                      className=" aspect-square w-24 h-full rounded-full"
                    />
                    <div className=" flex flex-col gap-2">
                      <h6 className=" text-primary-500 font-semibold  text-lg">
                        {name}
                      </h6>
                      <p className=" text-grey_one-500">{position}</p>
                    </div>
                  </div>
                  <p className=" text-grey_one-500">{comment}</p>
                </div>
              );
            })}
        </div>{" "}
        <div className=" flex gap-5 justify-center items-center mt-5 md:mt-10">
          {Array.from({ length: reviews.length }, (_, index) => {
            return (
              <button
                type="button"
                title="pagination-numbering"
                key={index}
                onClick={() => setTestimonialsPgVisited(index)}
                className={`w-3 hover:border-4 hover:w-5 hover:border-green-600 h-auto aspect-square rounded-full transition-all ${"bg-primary-500"}`}
              ></button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
