import { Metadata } from "next";
import ContactForm from "@/components/contact-form/contact-form";
import Testimonials from "@/components/reviews";
import InfiniteScroll from "@/components/transitions-effects/image-infinite-scroll";
import WhyChooseUse from "@/components/why-choose-us";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    " Contacting our team is your gateway to expert guidance and support in navigating today&apos;s technological landscape.",
};

export default function ContactUs() {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <section className="w-full flex flex-col md:flex-row items-start gap-10 md:gap-20 max-w-screen-xl px-5 md:px-10 md:my-16 py-10">
        <div className="w-full flex-1 md:flex-[0.4] flex text-right flex-col gap-10">
          <h6 className=" text-primary-500 text-md font-semibold">
            Let&apos;s hear you
          </h6>
          <h2 className="text-5xl max-w-xs md:max-w-full font-semibold">
            Contact our team
          </h2>
          <p>
            Contacting our team is your gateway to expert guidance and support
            in navigating today&apos;s technological landscape. Whether
            you&apos;re seeking advice on IT strategy, exploring custom software
            solutions, or needing immediate technical assistance, our team is
            here to help. We pride ourselves on responsiveness and dedication to
            understanding your unique business needs. Reach out to us today to
            start a conversation about how we can collaborate to achieve your
            goals and drive your business forward.
          </p>
          <InfiniteScroll />
        </div>
        <div className="w-full flex-1 md:flex-[0.6]">
          <ContactForm />
        </div>
      </section>
      {/* on-demand services  */}
      <section className="w-full flex justify-center ">
        <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
          <div className=" w-full max-w-screen-md flex flex-col gap-4">
            <h3 className=" text-4xl font-semibold">Why choose Mindwalks</h3>
            <p className=" text-grey_one-500">
              Choosing Mindwalks means choosing innovation, reliability, and
              expertise in the digital realm. We stand out for our deep
              understanding of diverse tech ecosystems, from fintech to
              healthtech to Edtech to Proptech, and our ability to tailor
              solutions that drive tangible business outcomes. Our commitment to
              excellence ensures that every project, whether in software
              development, IT infrastructure, or cybersecurity, is executed with
              precision and care. With Mindwalks, you gain a strategic partner
              dedicated to transforming challenges into opportunities, guiding
              your business towards sustained growth and success in a rapidly
              evolving market.
            </p>
          </div>
          <div className="w-full flex flex-col items-center gap-5 my-16">
            <WhyChooseUse />
          </div>
        </div>
      </section>

      {/* reviews and industries */}
      <section className="w-full bg-white flex justify-center py-10 md:py-16">
        <div className="w-full flex flex-col gap-10 max-w-screen-xl px-5 md:px-10 mb-16 md:my-16">
          <h3 className=" text-4xl font-semibold">
            What Industries and personalities say about us
          </h3>
          <Testimonials />
        </div>
      </section>
    </div>
  );
}
