import LinkButton from "@/components/buttons/links";
import Instagram from "@/statics/icons/instagram";
import LinkedIn from "@/statics/icons/linkedIn";
import Twitter from "@/statics/icons/twitter";
import Image from "next/image";
import Link from "next/link";

export default function FooterMenu() {
  return (
    <footer className=" bg-primary-500 text-white w-full flex flex-col items-center justify-center md:bg-[url('/bg_logo_footer.svg')] bg-contain bg-right-top bg-no-repeat ">
      <div className="w-full flex flex-col justify-center md:justify-normal items-center md:items-start gap-10 max-w-screen-xl px-5 md:px-10 py-10 my-16">
        <h2 className=" text-4xl md:text-6xl text-center md:text-left">
          Let&apos;s Build Today
        </h2>
        <LinkButton url="/contact-us" variant={2}>
          Let&apos;s talk
        </LinkButton>
        <div className="w-full flex flex-col md:flex-row justify-end md:justify-between items-center md:gap-5 gap-16 mt-10 md:mt-0">
          <div className="w-full grid grid-cols-3 md:flex items-center gap-5">
            {[
              {
                id: 1,
                url: "/case-study",
                title: "Our Services",
              },
              {
                id: 2,
                url: "/about-us",
                title: "Who we are",
              },
              {
                id: 3,
                url: "#",
                title: "News & Updates",
              },
              {
                id: 4,
                url: "/contact-us",
                title: "Support",
              },
              {
                id: 5,
                url: "#",
                title: "Privacy Policy",
              },
            ].map(({ id, url, title }) => (
              <Link href={url} key={id}>
                {title}
              </Link>
            ))}
          </div>
          <Image
            src={"/logo.svg"}
            alt="Mindwalks"
            height={300}
            width={200}
            className=" w-32 block md:hidden h-auto"
          />
          <div className=" flex flex-col gap-3 items-center">
            <div className=" flex justify-end md:items-center gap-4">
              {[
                {
                  id: 1,
                  icon: <LinkedIn className="w-4 h-4" />,
                  title: "LinkedIn",
                  url: "http://www.linkedin.com/in/mindwalks-creatives-ltd-6b432031a",
                },
                {
                  id: 2,
                  icon: <Twitter className="w-4 h-4" />,
                  title: "X",
                  url: "#",
                },
                {
                  id: 3,
                  icon: <Instagram className="w-4 h-4" />,
                  title: "Instagram",
                  url: "https://www.instagram.com/mindwalkscreatives?igsh=MXEzb24xdDFpdjRwOQ==",
                },
              ].map(({ id, icon, url, title }) => (
                <Link
                  key={id}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  title={title}
                  className=" bg-white/5 p-2 rounded-full hover:scale-125 transition-all"
                >
                  {icon}
                </Link>
              ))}
            </div>
            <Link href={"mailto:Info@mindwalks.org"}>Info@mindwalks.org</Link>
          </div>
        </div>
      </div>
      <div className="w-full border-t border-white/20 flex flex-col items-center justify-center">
        <div className="w-full max-w-screen-xl py-10 flex items-center justify-center md:justify-normal gap-4 ">
          <Image
            src={"/logo.svg"}
            alt="Mindwalks"
            height={300}
            width={200}
            className=" w-8 h-auto"
          />
          <p className=" text-xs">
            © 2024 Mindwalks Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
