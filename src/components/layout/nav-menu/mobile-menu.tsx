"use client";
import { motion } from "framer-motion";
import MobileNavItems from "./mobile-nav-items";
import Logo from "@/components/business-styles/logo";
// import { usePathname, useRouter } from "next/navigation";
// import { useEffect } from "react";
// import { useState } from "react";

export default function MobileMenu({
  isMenuOpen,
  setIsMenuOpen,
}: {
  isMenuOpen: boolean;
  setIsMenuOpen: Function;
}) {
  //   const router = usePathname();

  //   useEffect(() => {
  //     if (isMenuOpen) {
  //       setIsMenuOpen(false);
  //     }
  //     console.log("changes");
  //   }, [router]);

  return (
    <motion.div
      initial={{ x: -100 }}
      animate={{ x: 0 }}
      exit={{ x: 100 }}
      transition={{ duration: 0.2 }}
      className=" fixed top-0 right-0 z-50 h-screen w-full flex"
    >
      <div className="h-screen bg-white p-4 w-full">
        <div className="flex justify-between gap-5 p-4">
          <Logo />

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            onClick={() => setIsMenuOpen(false)}
            className="w-10 h-10  hover:text-primary-500 hover:rotate-180 transition-all hover:cursor-pointer"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </div>
        <MobileNavItems />
      </div>
    </motion.div>
  );
}
