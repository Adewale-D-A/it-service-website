// import Loading from "../../loading";

import { Metadata } from "next";
import Image from "next/image";
import LinkButton from "@/components/buttons/links";

export const metadata: Metadata = {
  title: "Case Study",
  description: "Built for software statrtups",
};

export default function AboutUs() {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <section className="w-full grid grid-cols-1  gap-10 max-w-screen-xl px-5 md:px-10 my-16 py-10">
        <div className=" flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-10 max-w-screen-sm text-center">
            <div className="text-4xl md:text-5xl font-bold text-center">
              <h2 className=" leading-tight">
                Products we&apos;ve built and still building
              </h2>
            </div>
            <p>
              Our products are crafted with precision to meet the diverse needs
              of modern businesses, ensuring efficiency, security and
              scalability.
            </p>
          </div>
          <div className="w-full flex items-center justify-center gap-4 flex-wrap">
            <LinkButton url="/contact-us">Let&apos;s talk</LinkButton>
            <LinkButton variant={2} url="/contact-us">
              Get quotation
            </LinkButton>
          </div>
        </div>
      </section>

      {/* projects  */}
      <section className="w-full bg-white flex justify-center pb-16">
        <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10">
          <div className="w-full flex flex-col items-center gap-10 my-16">
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5 gap-y-10 items-stretch">
              {[
                {
                  id: 1,
                  logo: "/7thCare.svg",
                  name: "7thCare",
                  description:
                    "7thCare focuses on enhancing healthcare solutions designed to enhance operational efficiency, improve patient care quality, and streamline administrative tasks, ensuring a seamless experience for both healthcare providers and patients.",
                  image: "/7thCareMobile.svg",
                  background: "bg-custom-7thcare-gradient",
                },
                {
                  id: 2,
                  logo: "/99keys.svg",
                  name: "99Keys",
                  description:
                    "99Apartment is designed to improve the efficiency of Apartment management operations, elevate real estate experiences by providing a seamless and user-friendly interface.",
                  image: "/99kWeb.png",
                  background: "bg-custom-99keys-gradient",
                },
                {
                  id: 3,
                  logo: "/premium.svg",
                  name: "Premium Souvenirs",
                  description:
                    "Premium Souvenirs focuses on enhancing e-commerce / marketplace solutions designed to enhance B2B operational efficiency, improve user friendly quality interface, and streamline administrative tasks, ensuring a seamless experience for both buyer and sellers.",
                  image: "/premium_screen.png",
                  background: "bg-custom-premium-gradient",
                },
                {
                  id: 4,
                  logo: "/trybz.svg",
                  name: "99Keys",
                  description:
                    "Trybz is designed to improve the efficiency of Ecoomerce management operations, to elevate e-marketing experiences by providing a seamless and user-friendly interface.",
                  image: "/trybz_screen.png",
                  background: "bg-custom-trybz-gradient",
                },
                {
                  id: 5,
                  logo: "/fiatexpress.svg",
                  name: "Fiatexpress",
                  description:
                    "Fiatexpress focuses on enhancing fintech solutions designed to enhance operational efficiency, improve  quality financial monetary value,  and streamline administrative tasks, ensuring a seamless experience for all users.",
                  image: "/fiatexpress_screen.png",
                  background: "bg-custom-fiat-gradient",
                },
                {
                  id: 6,
                  logo: "/99apartments.svg",
                  name: "AnonymizeCare",
                  description:
                    "At 99Apartment, we believe that finding the perfect place to call home is the foundation of a fulfilling life. We are dedicated to providing a seamless and delightful apartment rental experience, connecting you with extraordinary spaces that elevate your lifestyle. With our extensive selection of premium apartments and personalized service, we are here to help you find your ideal sanctuary.",
                  image: "/99apt_web.png",
                  background: "bg-custom-morgen-gradient",
                },
                {
                  id: 7,
                  logo: "/anonymize_care.png",
                  name: "99Apartment",
                  description:
                    "AnonymizeCare connects you to certified medical professionals—without ever revealing your identity. No names. No faces. Just care. Register in seconds, choose a nickname, and start receiving real medical advice and prescriptions from licensed consultants. Completely private. 100% secure.",
                  image: "/anon-care-homepage.png",
                  background: "bg-custom-anoncare-gradient",
                },
                {
                  id: 8,
                  logo: "/fireside.svg",
                  name: "fireside",
                  description:
                    "Fireside is aimed to create a supportive environment where users can gain valuable insights, develop their skills and achieve their career objectives through guided mentorship. Fireside is ready to elevate learning experiences and educational outcomes through scalable, interactive, and engaging platforms. They support personalized learning journeys and student engagement, streamlining mentorship programs and fostering collaboration",
                  image: "/MentorsWeb.png",
                  background: "bg-custom-fireside-gradient",
                },
              ].map(({ id, logo, name, description, image, background }) => (
                <div
                  key={id}
                  className={`w-full rounded-lg flex flex-col gap-10 items-stretch`}
                >
                  <div
                    className={`w-full ${background} h-[600px] rounded-lg flex flex-col justify-between gap-5 text-grey_one-600 font-semibold`}
                  >
                    <div className=" w-full p-10 flex flex-col gap-5 items-start">
                      <Image
                        src={logo}
                        alt={name}
                        height={300}
                        width={300}
                        className=" h-12 w-auto "
                      />
                    </div>
                    <div className=" ml-10 rounded-t-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={name}
                        height={1000}
                        width={1000}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  <p className=" font-normal px-5">{description}</p>
                </div>
              ))}
            </div>
            {/* <div className="w-full grid grid-cols-1 gap-5">
              {[
                {
                  id: 1,
                  logo: "/fireside.svg",
                  name: "fireside",
                  description:
                    "Fireside is aimed to create a supportive environment where users can gain valuable insights, develop their skills and achieve their career objectives through guided mentorship. Fireside is ready to elevate learning experiences and educational outcomes through scalable, interactive, and engaging platforms. They support personalized learning journeys and student engagement, streamlining mentorship programs and fostering collaboration",
                  image: "/MentorsWeb.png",
                  background: "bg-custom-fireside-gradient",
                },
              ].map(({ id, logo, name, description, image, background }) => (
                <div
                  key={id}
                  className={`w-full rounded-xl flex flex-col gap-10 `}
                >
                  <div
                    className={`w-full ${background} rounded-xl flex flex-col gap-10 text-grey_one-600 px-5 md:p-12  md:px-16`}
                  >
                    <div className=" w-full flex flex-col gap-5 items-start">
                      <Image
                        src={logo}
                        alt={name}
                        height={300}
                        width={300}
                        className=" h-16 md:h-20 w-auto aspect-square"
                      />
                    </div>
                    <div className=" md:ml-10 rounded-t-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={name}
                        height={1000}
                        width={1000}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                  <p className=" font-normal px-5">{description}</p>
                </div>
              ))}
            </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}
