import { Metadata } from "next";
import Image from "next/image";
import LinkButton from "@/components/buttons/links";
import TextChangeEffect from "@/components/transitions-effects/text-change";
import ParticleAnimation from "@/components/particle-animation";
import ProductCategory from "@/components/cards/product-categories";
import InfiniteScroll from "@/components/transitions-effects/image-infinite-scroll";
import Testimonials from "@/components/reviews";
import PageDelayLoader from "@/components/loader";
import WhyChooseUse from "@/components/why-choose-us";

export const metadata: Metadata = {
  title: "Home",
  description:
    "We are dedicated in providing state-of-the-art IT solutions with a focus on innovation, reliability and performance",
};

export default function Home() {
  return (
    <PageDelayLoader>
      <div className="w-full flex flex-col items-center justify-center">
        <section className="w-full grid grid-cols-1  md:grid-cols-2 gap-10 max-w-screen-xl px-5 md:px-10 mt-10 md:my-16 py-10">
          <div className=" flex flex-col gap-10">
            <div className="text-4xl md:text-5xl lg:text-6xl font-bold  leading-tight">
              <h2 className="">We build </h2>
              <TextChangeEffect />
              <h2>
                wtih on demand <br />
                engineering team
              </h2>
            </div>
            <p>
              We are dedicated in providing state-of-the-art IT solutions with a
              focus on innovation, reliability and performance. With deep
              industry expertise and a commitment to excellence, we transform
              your vision into reality, ensuring precision and superior outcomes
              every step of the way.
            </p>
            <LinkButton url="/contact-us">Let&apos;s talk</LinkButton>
          </div>
          <div className="hidden md:block">
            <ParticleAnimation />
          </div>
          <div className="md:hidden block">
            <Image
              src={"/internship.png"}
              alt={"internship"}
              height={1000}
              width={1000}
              className=" h-auto w-full"
            />
          </div>
        </section>

        {/* what we do  */}
        <section className="w-full bg-white flex justify-center ">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-4xl font-semibold">
                We nurture talents, from entry to senior level
              </h3>
              <p className=" text-grey_one-500">
                We craft and engineer pioneering IT solutions that cater to your
                unique business needs, we deliver custom solutions that drive
                growth and efficiency. From conceptualization to deployment, we
                manage every aspect of the development process with precision
                and excellence.
              </p>
            </div>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10">
              {[
                {
                  id: 1,
                  title: "Fintech",
                  description:
                    "Let’s transform the financial landscape innovative solution",
                  url: "#",
                  bg_image: "bg-[url('/innovations.svg')]",
                  bg_color: "bg-[#9747FF]",
                },
                {
                  id: 2,
                  title: "Web 3",
                  description:
                    "Let’s transform the financial landscape innovative solution",
                  url: "#",
                  bg_image: "bg-[url('/W.svg')]",
                  bg_color: "bg-[#F3DD16]",
                },
                {
                  id: 3,
                  title: "Healthtech",
                  description:
                    "Let’s innovate HealthTech to revolutionize healthcare experiences",
                  url: "#",
                  bg_image: "bg-[url('/heartbeat.svg')]",
                  bg_color: "bg-[#6363FF]",
                },
                {
                  id: 4,
                  title: "Proptech",
                  description:
                    "Let’s transform the property industry through innovative technology solutions",
                  url: "#",
                  bg_image: "bg-[url('/heartbeat.svg')]",
                  bg_color: "bg-[#6363FF]",
                },
                {
                  id: 5,
                  title: "Edutech",
                  description:
                    "Let’s transform learning with innovative edutech solutions",
                  url: "#",
                  bg_image: "bg-[url('/innovations.svg')]",
                  bg_color: "bg-[#9747FF]",
                },
              ].map(({ id, title, description, url, bg_image, bg_color }) => {
                return (
                  <ProductCategory
                    key={id}
                    title={title}
                    description={description}
                    url={url}
                    bg_image={bg_image}
                    bg_color={bg_color}
                  />
                );
              })}
              <div className="w-full flex flex-col gap-5 justify-between items-stretch">
                <div className=" h-10"></div>
                <div className="w-full h-full min-h-52 flex flex-col justify-end gap-5 items-center pb-10 px-5 md:px-10">
                  <h6 className=" text-lg font-semibold">
                    Want to launch and scale your product and services
                  </h6>
                  <p className=" text-grey_one-500">
                    We have built companies products over the years
                  </p>
                  <LinkButton url="/contact-us">Let&apos;s talk</LinkButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* our porfolio  */}
        <section className="w-full bg-white flex justify-center">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-4xl font-semibold">Our Portfolio</h3>
              <p className=" text-grey_one-500">
                Our clients span across industries, including healthcare
                providers, financial institutions, educational organization,
                real estate developers, and blockchain startups. We tailor our
                solutions to meet their specific needs, ensuring innovation,
                reliability and scalability
              </p>
            </div>
            <div className="w-full flex flex-col items-center gap-5 my-16">
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-5">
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
                      "99Keys is an all-in-one platform for finding and booking luxury spaces",
                    image: "/99kWeb.png",
                    background: "bg-custom-99keys-gradient",
                  },
                ].map(({ id, logo, name, description, image, background }) => (
                  <div
                    key={id}
                    className={`w-full ${background} rounded-lg flex flex-col gap-5 text-grey_one-600 font-semibold`}
                  >
                    <div className=" w-full p-4 md:p-10 flex flex-col gap-5 items-start">
                      <Image
                        src={logo}
                        alt={name}
                        height={300}
                        width={300}
                        className=" h-20 w-auto aspect-square"
                      />
                      <p>{description}</p>
                    </div>
                    <div className="ml-3 md:ml-10 rounded-t-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={name}
                        height={1000}
                        width={1000}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-full grid grid-cols-1 gap-5">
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
                    className={`w-full ${background} rounded-lg flex flex-col gap-5 p-4 md:p-10 px-5 md:px-20 text-grey_one-600 font-semibold`}
                  >
                    <div className=" w-full flex flex-col gap-5 items-start">
                      <Image
                        src={logo}
                        alt={name}
                        height={300}
                        width={300}
                        className=" h-16 md:h-20 w-auto aspect-square"
                      />
                      <p className="">{description}</p>
                    </div>
                    <div className=" rounded-xl overflow-hidden">
                      <Image
                        src={image}
                        alt={name}
                        height={1000}
                        width={1000}
                        className="w-full h-auto"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className=" w-full flex justify-center my-10">
                <LinkButton url="/contact-us">View more case study</LinkButton>
              </div>
            </div>
          </div>
        </section>

        {/* trusted by our clients */}
        <section className="w-full bg-white flex flex-col justify-center items-center pb-8 md:pb-16">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 overflow-x-hidden">
            <h3 className=" text-4xl font-semibold text-center">
              Trusted by Our clients
            </h3>
          </div>
          <div className="w-full my-10 flex items-center justify-center">
            <InfiniteScroll />
          </div>
        </section>

        {/* on-demand services  */}
        <section className="w-fullflex justify-center ">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-4xl font-semibold">On-demand services</h3>
              <p className=" text-grey_one-500">
                In today’s fast-paced digital landscape, businesses need to stay
                agile and responsive to changing demands. Our on-demand IT
                services are designed to provide your company with the
                flexibility and expertise you need, exactly when you need it.
              </p>
            </div>
            <div className="w-full flex flex-col items-center gap-5 my-16">
              <WhyChooseUse />
            </div>
          </div>
        </section>

        {/* our presence  */}
        <section className="w-full bg-white flex justify-center">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-4xl font-semibold">
                Our presence is felt all over
              </h3>
              <p className=" text-grey_one-500">
                Our influence spans across diverse region delivering tailored
                solutions that meet technological needs. From robust
                infrastructure setups to innovate software solutions, we empower
                businesses with scalable and efficient IT services.
              </p>
            </div>
            <div className="w-full flex md:flex-row flex-col items-center gap-5 my-16">
              <div className="w-full ">
                <Image
                  src={"/presence_map.png"}
                  alt="Mindwalks presence"
                  height={1000}
                  width={1000}
                  className="w-full h-auto"
                />
              </div>
              <div className="flex md:w-fit justify-between md:justify-center flex-wrap w-full md:flex-col flex-row gap-4 md:px-10">
                {[
                  {
                    id: 1,
                    title: "companies",
                    number: 2000,
                  },
                  {
                    id: 2,
                    title: "hires",
                    number: 1000,
                  },
                  {
                    id: 3,
                    title: "hires",
                    number: 1000,
                  },
                ].map(({ id, title, number }) => (
                  <div
                    key={id}
                    className={`text-primary-500 rounded-lg flex flex-col items-start md:p-4`}
                  >
                    <h6 className=" font-semibold text-2xl md:text-3xl text-nowrap ">
                      {number} +
                    </h6>
                    <p className=" text-sm uppercase">{title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* reviews and industries */}
        <section className="w-full bg-white flex justify-center">
          <div className="w-full flex flex-col gap-10 max-w-screen-xl px-5 md:px-10 mb-16 md:my-16">
            <h3 className=" text-4xl font-semibold">
              What Industries and personalities say about us
            </h3>
            <Testimonials />
          </div>
        </section>

        {/* our blog */}
        <section className="w-full bg-white flex justify-center">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-4xl font-semibold">Our Blog</h3>
              <p className=" text-grey_one-500">
                Figma ipsum component variant main layer. Arrow scale align
                italic community font horizontal clip image underline. Move
                object prototype arrange
              </p>
            </div>
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10">
              {[
                {
                  id: 1,
                  title:
                    "Figma ipsum component variant main layer. Duplicate export rectangle outline select Fintech",
                  description:
                    "font line. Selection blur hand fill vector. Arrange layout strikethrough line line plugin vertical variant boolean. Vertical main scrolling connection font distribute library. ",
                  url: "#",
                  image_url: "/placeholders_3.png",
                  bg_image: "bg-[url('/placeholders_1.png')]",
                  bg_color: "bg-[#9747FF]",
                  blog_category: "Web application dev",
                  blog_read_time: 2,
                },
                {
                  id: 2,
                  title:
                    "Figma ipsum component variant main layer. Duplicate export rectangle outline select Fintech",
                  description:
                    "font line. Selection blur hand fill vector. Arrange layout strikethrough line line plugin vertical variant boolean. Vertical main scrolling connection font distribute library. ",
                  url: "#",
                  image_url: "/placeholders_2.png",
                  bg_image: "bg-[url('/placeholders_1.png')]",
                  bg_color: "bg-[#9747FF]",
                  blog_category: "Web application dev",
                  blog_read_time: 2,
                },
                {
                  id: 3,
                  title:
                    "Figma ipsum component variant main layer. Duplicate export rectangle outline select Fintech",
                  description:
                    "font line. Selection blur hand fill vector. Arrange layout strikethrough line line plugin vertical variant boolean. Vertical main scrolling connection font distribute library. ",
                  url: "#",
                  image_url: "/placeholders_1.png",
                  bg_image: "bg-[url('/placeholders_1.png')]",
                  bg_color: "bg-[#9747FF]",
                  blog_category: "Web application dev",
                  blog_read_time: 2,
                },
              ].map(
                ({
                  id,
                  title,
                  description,
                  url,
                  image_url,
                  bg_image,
                  bg_color,
                  blog_category,
                  blog_read_time,
                }) => {
                  return (
                    <ProductCategory
                      key={id}
                      title={title}
                      description={description}
                      url={url}
                      image_url={image_url}
                      bg_image={bg_image}
                      bg_color={bg_color}
                      is_blog={true}
                      blog_category={blog_category}
                      blog_read_time={blog_read_time}
                    />
                  );
                }
              )}
            </div>
          </div>
        </section>
      </div>
    </PageDelayLoader>
  );
}
