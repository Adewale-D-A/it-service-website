import Logo from "@/components/business-styles/logo";
import LinkButton from "@/components/buttons/links";
import NavItems from "./nav-items";

export default function NavMenu() {
  return (
    <nav className="w-full flex flex-col items-center justify-center">
      <div className="w-full flex justify-between gap-4 max-w-screen-xl px-5 md:px-10 py-5">
        <Logo />
        <div className=" flex justify-end">
          <div className="w-full flex items-center justify-between gap-14">
            <NavItems />
            <LinkButton url="#">Let's talk</LinkButton>
          </div>
        </div>
      </div>
    </nav>
  );
}
