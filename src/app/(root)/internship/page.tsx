import Image from "next/image";
import { Metadata } from "next";
import LinkButton from "@/components/buttons/links";
import IntershipTab from "@/components/internship-tab";
import Testimonials from "@/components/reviews";
import InternshipForm from "@/components/internship-form";

export const metadata: Metadata = {
  title: "Internship",
  description:
    "We identify, train and empower Africa's next generational talent",
};

export default function Internship() {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <section className="w-full flex flex-col md:flex-row items-start gap-10 max-w-screen-xl px-5 md:px-10 my-16 py-10">
        <div className=" flex-1 md:flex-[0.6] flex flex-col gap-14">
          <h2 className="text-4xl md:text-5xl  font-bold leading-tight md:leading-snug">
            We identify, train and empower Africa&apos;s next generational
            talent
          </h2>
          <p>
            We are dedicated in providing state-of-the-art IT solutions with a
            focus on innovation, reliability and performance. With deep industry
            expertise and a commitment to excellence, we transform your vision
            into reality, ensuring precision and superior outcomes every step of
            the way.
          </p>
          <div className=" mt-10">
            <LinkButton url="/contact-us">Let&apos;s talk</LinkButton>
          </div>
        </div>
        <div className="w-full flex-1 md:flex-[0.4]">
          <Image
            src={"/internship.png"}
            alt={"internship"}
            height={1000}
            width={1000}
            className=" h-auto w-full"
          />
        </div>
      </section>

      {/* trainee journey */}
      <section className="w-full bg-white flex justify-center overflow-hidden">
        <div className="w-full flex flex-col gap-10 max-w-screen-xl px-5 md:px-10 py-10 my-16">
          <h3 className=" text-4xl font-semibold text-center">
            We take our trainees on a career journey based on their strength and
            interest in Technology paths
          </h3>
          <div className="w-full">
            <IntershipTab />
          </div>
        </div>
      </section>

      {/* join us*/}
      <section className="w-full bg-white flex justify-center">
        <div className="w-full flex flex-col gap-16 max-w-screen-xl px-5 md:px-10 py-10 my-16 mb-24">
          <div className=" w-full max-w-screen-md flex flex-col gap-4">
            <h3 className=" text-3xl md:text-5xl font-bold text-primary-500 leading-snug">
              <span className=" font-normal leading-snug">
                Join our Mind-blowing team,
              </span>
              <br />
              <span className="leading-snug">
                building digitally-native products for startups and traditional companies
              </span>
            </h3>
          </div>
          <InternshipForm />
          {/* <LinkButton url="/contact-us">Internship</LinkButton> */}
        </div>
      </section>

      {/* reviews and industries */}
      <section className="w-full bg-white flex justify-center">
        <div className="w-full flex flex-col gap-10 max-w-screen-xl px-5 md:px-10 py-10 my-16">
          <h3 className="text-4xl font-semibold text-center">
            What Interns say about Mindwalks
          </h3>
          <Testimonials />
        </div>
      </section>
    </div>
  );
}
