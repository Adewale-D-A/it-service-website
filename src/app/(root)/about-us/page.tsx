// import Loading from "../../loading";

import { Metadata } from "next";
import Image from "next/image";
import LinkButton from "@/components/buttons/links";
import partners from "@/statics/assets/partners.json";
import leadership from "@/statics/assets/team.json";
import Team from "@/components/cards/team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Building software for statrtups and traditional companies",
};

export default function AboutUs() {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <section className="w-full grid grid-cols-1  md:grid-cols-2 gap-10 max-w-screen-xl px-5 md:px-10 my-16 py-10">
        <div className=" flex flex-col gap-10">
          <div className="text-4xl md:text-5xl font-bold  leading-tight">
            <h2>
            Building software for global organisations <br />

            </h2>
          </div>
          <p>
            Our specialized services are crafted with startups and global companies in mind,
            designed to fuel innovation and accelerate growth. We understand the
            unique challenges and opportunities that startups face, offering
            tailored solutions to meet their specific needs.
          </p>
          <LinkButton url="/contact-us">Let&apos;s talk</LinkButton>
        </div>
        <div className="w-full">
          <Image
            src={"/7thCareMobile.svg"}
            alt={"mobile app development"}
            height={1000}
            width={1000}
            className=" h-auto w-full"
          />
        </div>
      </section>

      {/* our mission  */}
      <section className="w-full bg-[url('/office_conference.jpeg')] bg-cover bg-center bg-no-repeat ">
        <div className="w-full bg-black/80 flex justify-center">
          <div className="w-full flex md:flex-row text-white flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-28">
            <div className="  flex-1 md:flex-[0.4] flex flex-col gap-3">
              <h5 className=" font-semibold">OUR MISSION</h5>
              <h2 className=" text-3xl md:text-4xl text-primary-500 font-semibold">
              Building software for global organisations
              </h2>
            </div>
            <div className=" flex-1 md:flex-[0.6] mt-24 md:mt-52">
              <p>
                Our mission is to empower startup and traditional companies with innovative
                technology solutions that drive growth, efficiency, and success.
                We are dedicated to fostering a culture of creativity and
                collaboration, providing tailored services that support our
                clients&apos; journey from ideation to market leadership. By
                delivering reliable, scalable, and cost-effective IT solutions,
                we aim to be the strategic partner startups trust to navigate
                challenges, seize opportunities, and achieve sustainable growth
                in a dynamic digital world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* our story  */}
      <section className="w-full bg-white flex justify-center">
        <div className="w-full flex flex-col md:flex-row gap-32 md:gap-10  max-w-screen-xl px-5 md:px-10 py-10 my-28">
          <div className="w-full flex flex-col gap-16 md:pr-24">
            <div className="w-full flex flex-col gap-3">
              <h3 className=" text-4xl font-semibold">Our Story</h3>
            </div>
            <div className="w-full flex flex-col">
              <div className=" flex gap-6 items-stretch">
                <div className=" flex items-center flex-col">
                  <div className=" w-10 h-10 aspect-square border-2 border-primary-500 rounded-full"></div>
                  <div className=" w-[2px] h-full bg-black"></div>
                </div>
                <p className=" pb-16">
                  Our story began with a vision to revolutionize the way
                  startups thrive in a competitive landscape. Founded
                  by passionate technologists, we set out to bridge the gap
                  between innovation and execution. From our humble beginnings,
                  we&apos;ve grown into a trusted partner for startups
                  worldwide, leveraging cutting-edge technology to solve complex
                  challenges. Fueled by a commitment to excellence and client
                  success, we&apos;ve forged lasting relationships and empowered
                  countless startups to turn their ideas into reality.
                </p>
              </div>
              <div className=" flex gap-6 items-stretch">
                <div className=" flex items-center flex-col">
                  <div className=" w-10 h-10 aspect-square border-2 border-primary-500 rounded-full"></div>
                  <div className="w-[2px] h-full bg-black"></div>
                </div>
                <p className=" pb-16">
                  Today, we continue to innovate, evolve, and shape the future
                  of technology, one partnership at a time. Our journey started
                  with a shared belief: that every startup has the
                  potential to make a transformative impact. From day one,
                  we&apos;ve been driven by a passion for innovation and a
                  commitment to empowering entrepreneurs.{" "}
                </p>
              </div>
              <div className=" flex items-start gap-6">
                <div className=" w-10 h-10 aspect-square border border-primary-500 rounded-full"></div>
                <p>
                  Through dedication and expertise, we&apos;ve grown alongside
                  our clients, overcoming obstacles and celebrating milestones
                  together. Our story is defined by collaboration, resilience,
                  and a relentless pursuit of excellence. As we continue to
                  evolve, our mission remains clear: to inspire and support
                  startups in achieving their ambitions, shaping a brighter
                  future through technology.{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col uppercase items-center ">
            {[
              {
                id: 1,
                bg_hex: "bg-[#FFD669]",
                value: "2012",
                title: "Mindwalks Founded",
                text_color: "text-primary-500",
              },
              {
                id: 2,
                bg_hex: "bg-[#8A8AB5AD]",
                value: "800",
                title: "products",
                text_color: "text-primary-500",
              },
              {
                id: 3,
                bg_hex: "bg-[#000134E0]",
                value: "50+",
                title: "Hires",
                text_color: "text-white",
              },
              {
                id: 4,
                bg_hex: "bg-[#106B18D6]",
                value: "$300k",
                title: "Revenue",
                text_color: "text-white",
              },
            ].map(({ id, bg_hex, value, title, text_color }) => (
              <div
                key={id}
                className={` w-40 md:w-full text-center mt-[-10px] md:mt-[-30px] flex flex-col gap-2 justify-center items-center p-5 md:p-10 rounded-full aspect-square ${bg_hex} ${text_color}`}
              >
                <h5 className="text-3xl font-semibold">{value}</h5>
                <h6 className=" font-semibold text-sm uppercase">{title}</h6>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* our clients are backed*/}
      <section className="w-full bg-white flex justify-center">
        <div className="w-full flex flex-col gap-16 max-w-screen-xl px-5 md:px-10 py-10 my-0 md:my-8">
          <div className=" w-full flex flex-col gap-4">
            <h3 className=" text-4xl font-semibold">
              Our clients are backed by the best
            </h3>
            <p className=" text-grey_one-500">
              Our commitment to excellence ensures that every client receives
              top-tier service, tailored specifically to their needs. Whether
              it&apos;s robust IT infrastructure, cutting-edge cybersecurity
              measures, or customized software development, we stand by our
              clients every step of the way. Partner with us and experience the
              confidence of being supported by a team dedicated to your success.
            </p>
          </div>
          <div className="w-full grid grid-cols-2 md:grid-cols-5 items-center gap-8">
            {partners.map(({ id, logo, name }) => {
              if (!(name === "scroll-adjuster")) {
                return (
                  <div
                    key={id}
                    className={`w-full border p-3 rounded-lg hover:shadow-lg shadow-md hover:shadow-black/20 transition-all cursor-pointer`}
                  >
                    <Image
                      src={logo}
                      alt={name}
                      height={300}
                      width={300}
                      className=" w-full h-16  object-contain"
                    />
                  </div>
                );
              } else return;
            })}
          </div>
        </div>
      </section>

      {/* our leadership & experience*/}
      <section className="w-full bg-white flex justify-center">
        <div className="w-full flex flex-col gap-16 max-w-screen-xl px-5 md:px-10 py-10 my-16">
          <div className=" w-full flex flex-col gap-4">
            <h3 className=" text-4xl font-semibold">
              Our leadership & experience
            </h3>
          </div>
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10">
            {leadership.map(
              ({ id, image, name, position, linkedin, twitter }) => (
                <div key={id}>
                  <Team
                    id={id}
                    image={image}
                    position={position}
                    name={name}
                    linkedin={linkedin}
                    twitter={twitter}
                    email=""
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* join us*/}
      <section className="w-full bg-white flex justify-center">
        <div className="w-full flex flex-col gap-16 max-w-screen-xl px-5 md:px-10 py-10 my-16 mb-24">
          <div className=" w-full flex flex-col gap-4">
            <h3 className=" text-3xl md:text-5xl font-bold text-primary-500 leading-snug">
              <span className=" font-normal leading-snug">
                Join our Mind-blowing team,
              </span>
              <br />
              <span className=" leading-snug">
                building digitally-native products for startups and traditional companies
              </span>
            </h3>
          </div>
          <LinkButton url="/contact-us">We&apos;re hiring</LinkButton>
        </div>
      </section>
    </div>
  );
}
