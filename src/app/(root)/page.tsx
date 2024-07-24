import { Metadata } from "next";
import Image from "next/image";
import LinkButton from "@/components/buttons/links";
import TextChangeEffect from "@/components/transitions-effects/text-change";
import ParticleAnimation from "@/components/particle-animation";
import ProductCategory from "@/components/cards/product-categories";
import InfiniteScroll from "@/components/transitions-effects/image-infinite-scroll";
import Testimonials from "@/components/reviews";
import PageDelayLoader from "@/components/loader";

export const metadata: Metadata = {
  title: "Home",
  description:
    "We are dedicated in providing state-of-the-art IT solutions with a focus on innovation, reliability and performance",
};

export default function Home() {
  return (
    <PageDelayLoader>
      <div className="w-full flex flex-col items-center justify-center">
        <section className="w-full grid grid-cols-1  md:grid-cols-2 gap-10 max-w-screen-xl px-5 md:px-10 my-16 py-10">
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
            <LinkButton url="#">Let&apos;s talk</LinkButton>
          </div>
          <div className="hidden md:block">
            <ParticleAnimation />
          </div>
        </section>

        {/* what we do  */}
        <section className="w-full bg-white flex justify-center ">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-2xl md:text-4xl font-semibold">
                We build and develop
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
                  <LinkButton url="#">Let&apos;s talk</LinkButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* our porfolio  */}
        <section className="w-full bg-white flex justify-center">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-2xl md:text-4xl font-semibold">
                Our Portfolio
              </h3>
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
                      "99Apartment is designed to improve the efficiency of Apartment management operations, elevate real estate experiences by providing a seamless and user-friendly interface.",
                    image: "/99kWeb.png",
                    background: "bg-custom-99keys-gradient",
                  },
                ].map(({ id, logo, name, description, image, background }) => (
                  <div
                    key={id}
                    className={`w-full ${background} rounded-lg flex flex-col gap-5 text-grey_one-600 font-semibold`}
                  >
                    <div className=" w-full p-10 flex flex-col gap-5 items-start">
                      <Image
                        src={logo}
                        alt={name}
                        height={300}
                        width={300}
                        className=" h-20 w-auto aspect-square"
                      />
                      <p>{description}</p>
                    </div>
                    <div className=" ml-10">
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
                      "MIA is aimed to create a supportive environment where users can gain valuable insights, develop their skills and achieve their career objectives through guided mentorship. MIA is ready to elevate learning experiences and educational outcomes through scalable, interactive, and engaging platforms. They support personalized learning journeys and student engagement, streamlining mentorship programs and fostering collaboration",
                    image: "/MentorsWeb.png",
                    background: "bg-custom-fireside-gradient",
                  },
                ].map(({ id, logo, name, description, image, background }) => (
                  <div
                    key={id}
                    className={`w-full ${background} rounded-xl flex flex-col gap-10 text-grey_one-600 font-semibold p-12 px-16`}
                  >
                    <div className=" w-full flex flex-col gap-5 items-start">
                      <Image
                        src={logo}
                        alt={name}
                        height={300}
                        width={300}
                        className=" h-20 w-auto aspect-square"
                      />
                      <p className=" px-10">{description}</p>
                    </div>
                    <div className=" ml-10">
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
                <LinkButton url="#">View more case study</LinkButton>
              </div>
            </div>
          </div>
        </section>

        {/* trusted by our clients */}
        <section className="w-full bg-white flex justify-center pb-16">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 overflow-y-hidden overflow-x-hidden">
            <div className=" w-full flex flex-col gap-4">
              <h3 className=" text-2xl md:text-4xl font-semibold text-center">
                Trusted by Our clients
              </h3>
            </div>
            <div className="w-full flex flex-col items-center gap-5 my-16 ">
              <InfiniteScroll />
            </div>
          </div>
        </section>

        {/* on-demand services  */}
        <section className="w-fullflex justify-center ">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-2xl md:text-4xl font-semibold">
                On-demand services
              </h3>
              <p className=" text-grey_one-500">
                In today’s fast-paced digital landscape, businesses need to stay
                agile and responsive to changing demands. Our on-demand IT
                services are designed to provide your company with the
                flexibility and expertise you need, exactly when you need it.
              </p>
            </div>
            <div className="w-full flex flex-col items-center gap-5 my-16">
              <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-10">
                {[
                  {
                    id: 1,
                    logo: "/7thCare.svg",
                    name: "7thCare",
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
                    logo: "/99keys.svg",
                    name: "Execute, iterate",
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
                    logo: "/99keys.svg",
                    name: "Plan Strategy",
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
                    logo: "/99keys.svg",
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
                    name: "Research, Ideate",
                    title: "Research, Ideate",
                    description:
                      "Figma ipsum component variant main layer. Horizontal project boolean layer bullet. Thumbnail rectangle component plugin star figjam flows image frame. ",
                  },
                ].map(({ id, logo, title, icon, name, description }) => (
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

        {/* our presence  */}
        <section className="w-full bg-white flex justify-center">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-2xl md:text-4xl font-semibold">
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
              <div className="flex md:w-fit md:justify-center w-full md:flex-col flex-row gap-4 px-10">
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
                    className={`w-full text-primary-500 rounded-lg flex flex-col items-start p-4`}
                  >
                    <h6 className=" font-semibold text-3xl text-nowrap ">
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
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10 my-16">
            <div className=" w-full flex flex-col gap-4">
              <h3 className=" text-2xl md:text-4xl font-semibold">
                What Industries and personalities say about us
              </h3>
            </div>
            <Testimonials />
          </div>
        </section>

        {/* our blog */}
        <section className="w-full bg-white flex justify-center">
          <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10">
            <div className=" w-full max-w-screen-md flex flex-col gap-4">
              <h3 className=" text-2xl md:text-4xl font-semibold">Our Blog</h3>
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
