import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Prodcuts",
  description: "Products we’ve built and still building",
};

export default function Products() {
  return (
    <div className="w-full flex flex-col items-center justify-center">
      <section className="w-full grid grid-cols-1  md:grid-cols-2 gap-10 max-w-screen-xl px-5 md:px-10 my-16 py-10"></section>
    </div>
  );
}
