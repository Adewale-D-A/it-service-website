import Link from "next/link";
import { ReactNode } from "react";

export default function LinkButton({
  url,
  children,
}: {
  url: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={url}
      className="w-fit text-nowrap rounded-full p-4 px-16 text-white font-semibold bg-primary-500 hover:transition-all hover:bg-primary-600"
    >
      {children}
    </Link>
  );
}
