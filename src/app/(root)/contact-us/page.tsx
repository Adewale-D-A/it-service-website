import { Metadata } from "next";
import ContactForm from "@/components/contact-form/contact-form";
import Testimonials from "@/components/reviews";
import InfiniteScroll from "@/components/transitions-effects/image-infinite-scroll";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    " Contacting our team is your gateway to expert guidance and support in navigating today&apos;s technological landscape.",
};

export default function ContactUs() {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <section className="w-full flex flex-col md:flex-row items-start gap-10 max-w-screen-xl px-5 md:px-10 my-16 py-10">
        <div className="w-full flex-1 md:flex-[0.4] flex flex-col gap-10">
          <h6 className=" text-primary-500 text-md font-semibold">
            Let&apos;s hear you
          </h6>
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-semibold">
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
            <h3 className=" text-2xl md:text-4xl font-semibold">
              Why choose Minwalks
            </h3>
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
            <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-10">
              {[
                {
                  id: 1,
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
                      />
                    </svg>
                  ),
                  title: "Develop Ideas",
                  description:
                    "Figma ipsum component variant main layer. Horizontal project boolean layer bullet. Thumbnail rectangle component plugin star figjam flows image frame. ",
                },
                {
                  id: 2,
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      strokeWidth={2}
                      className="w-6 h-6"
                      viewBox="0 0 16 16"
                    >
                      <path d="M12.438 1.668V7H11.39V2.684h-.051l-1.211.859v-.969l1.262-.906h1.046z" />
                      <path
                        fillRule="evenodd"
                        d="M11.36 14.098c-1.137 0-1.708-.657-1.762-1.278h1.004c.058.223.343.45.773.45.824 0 1.164-.829 1.133-1.856h-.059c-.148.39-.57.742-1.261.742-.91 0-1.72-.613-1.72-1.758 0-1.148.848-1.835 1.973-1.835 1.09 0 2.063.636 2.063 2.687 0 1.867-.723 2.848-2.145 2.848zm.062-2.735c.504 0 .933-.336.933-.972 0-.633-.398-1.008-.94-1.008-.52 0-.927.375-.927 1 0 .64.418.98.934.98"
                      />
                      <path d="M4.5 13.5a.5.5 0 0 1-1 0V3.707L2.354 4.854a.5.5 0 1 1-.708-.708l2-1.999.007-.007a.5.5 0 0 1 .7.006l2 2a.5.5 0 1 1-.707.708L4.5 3.707z" />
                    </svg>
                  ),
                  title: "Execute, iterate",
                  description:
                    "Figma ipsum component variant main layer. Horizontal project boolean layer bullet. Thumbnail rectangle component plugin star figjam flows image frame. ",
                },
                {
                  id: 3,
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      strokeWidth={2}
                      className="w-6 h-6"
                      viewBox="0 0 16 16"
                    >
                      <path d="M5 8.5A2.5 2.5 0 0 1 7.5 6H9V4.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L9.41 8.658A.25.25 0 0 1 9 8.466V7H7.5A1.5 1.5 0 0 0 6 8.5V11H5z" />
                      <path
                        fillRule="evenodd"
                        d="M6.95.435c.58-.58 1.52-.58 2.1 0l6.515 6.516c.58.58.58 1.519 0 2.098L9.05 15.565c-.58.58-1.519.58-2.098 0L.435 9.05a1.48 1.48 0 0 1 0-2.098zm1.4.7a.495.495 0 0 0-.7 0L1.134 7.65a.495.495 0 0 0 0 .7l6.516 6.516a.495.495 0 0 0 .7 0l6.516-6.516a.495.495 0 0 0 0-.7L8.35 1.134Z"
                      />
                    </svg>
                  ),
                  title: "Plan Strategy",
                  description:
                    "Figma ipsum component variant main layer. Horizontal project boolean layer bullet. Thumbnail rectangle component plugin star figjam flows image frame. ",
                },
                {
                  id: 4,
                  icon: (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="size-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                      />
                    </svg>
                  ),
                  title: "Research, Ideate",
                  description:
                    "Figma ipsum component variant main layer. Horizontal project boolean layer bullet. Thumbnail rectangle component plugin star figjam flows image frame. ",
                },
              ].map(({ id, title, icon, description }) => (
                <div
                  key={id}
                  className={`w-full text-primary-500 rounded-lg flex flex-col items-start gap-5 p-4 bg-white border border-grey_one-500`}
                >
                  {icon}
                  <h6 className=" font-semibold ">{title}</h6>
                  <p className=" text-grey_one-500 text-sm">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* reviews and industries */}
      <section className="w-full bg-white flex justify-center">
        <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
          <div className=" w-full flex flex-col gap-4">
            <h3 className=" text-2xl md:text-4xl font-semibold">
              What Industries and personalities say about us
            </h3>
          </div>
          <Testimonials />
        </div>
      </section>
    </div>
  );
}
