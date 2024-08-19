import ProductCategory from "@/components/cards/product-categories";
import blogContents from "@/statics/assets/blogs.json";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blogs",
  description: "State of the art blog contents",
};

export default function Blogs() {
  return (
    <section className="w-full flex justify-center">
      <div className="w-full flex flex-col gap-5 max-w-screen-xl px-5 md:px-10 py-10">
        <div className=" w-full flex flex-col gap-4">
          <Link href={"#"} className=" text-4xl font-semibold">
            Mindwalks Blogs
          </Link>
          <p className=" text-grey_one-500">State of the art blog contents</p>
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10">
          {blogContents.map((item) => {
            return (
              <ProductCategory
                key={item?.id}
                title={item?.title}
                description={item?.summary}
                url={`/blogs/${item?.id}`}
                image_url={item?.bannerImg}
                bg_image={item?.bannerImg}
                bg_color={"bg-[#9747FF]"}
                is_blog={true}
                blog_category={"climate"}
                blog_read_time={2}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
