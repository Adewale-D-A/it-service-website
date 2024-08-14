"use client";
import { motion } from "framer-motion";
import MobileNavItems from "./mobile-nav-items";
import Logo from "@/components/business-styles/logo";
import LinkButton from "@/components/buttons/links";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function MobileMenu({
  isMenuOpen,
  setIsMenuOpen,
}: {
  isMenuOpen: boolean;
  setIsMenuOpen: Function;
}) {
  const pathname = usePathname();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  if (isMenuOpen) {
    return (
      <motion.div
        initial={{ x: -100 }}
        animate={{ x: 0 }}
        exit={{ x: 100 }}
        transition={{ duration: 0.2 }}
        className=" fixed top-0 right-0 z-50 h-screen w-full flex"
      >
        <div className="h-screen bg-white p-4 w-full flex flex-col gap-16 px-10">
          <div className="flex justify-between gap-5">
            <Logo />
            <button
              type="button"
              title="close menu"
              onClick={() => setIsMenuOpen(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-10 h-10  hover:text-primary-500 hover:rotate-180 transition-all hover:cursor-pointer"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <MobileNavItems />
          <LinkButton url="/contact-us" fullwidth={true}>
            Let&apos;s talk
          </LinkButton>
        </div>
      </motion.div>
    );
  } else return;
}
