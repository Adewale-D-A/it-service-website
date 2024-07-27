import Logo from "@/components/business-styles/logo";
import LinkButton from "@/components/buttons/links";
import NavItems from "./nav-items";

export default function NavMenu() {
  return (
    <nav className="w-full flex flex-col items-center justify-center">
      <div className="w-full flex justify-between gap-4 max-w-screen-xl px-5 md:px-10 py-5">
        <Logo />

        {/* full menu on medium screens */}
        <div className=" hidden justify-end md:flex">
          <div className="w-full flex items-center justify-between gap-14">
            <NavItems />
            <LinkButton url="/contact-us">Let&apos;s talk</LinkButton>
          </div>
        </div>

        {/* show hamburger menu on mobile */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="block md:hidden w-8 h-8 text-primary-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </div>
    </nav>
  );
}
