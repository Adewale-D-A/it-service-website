import Link from "next/link";
import { ReactNode } from "react";

export default function LinkButton({
  url,
  children,
  variant = 1,
  fullwidth,
}: {
  url: string;
  children: ReactNode;
  variant?: number;
  fullwidth?: boolean;
}) {
  return (
    <Link
      href={url}
      className={`${
        fullwidth ? "w-full text-center" : "w-fit"
      } text-nowrap rounded-full p-4 px-16 ${
        variant === 1
          ? "text-white bg-primary-500 hover:bg-primary-600"
          : "text-primary-500 bg-white hover:border hover:text-white hover:border-white hover:bg-transparent"
      }  font-semibold   hover:transition-all `}
    >
      {children}
    </Link>
  );
}
