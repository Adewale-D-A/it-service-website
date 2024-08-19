import Image from "next/image";
import Link from "next/link";

export default function ProductCategory({
  title,
  description,
  url,
  image_url,
  bg_image,
  bg_color,
  is_blog = false,
  blog_category,
  blog_read_time,
}: {
  title: string;
  description: string;
  url: string;
  bg_image: string;
  image_url?: string;
  bg_color: string;
  is_blog?: boolean;
  blog_category?: string;
  blog_read_time?: number;
}) {
  return (
    <div
      className={`w-full flex ${
        is_blog ? "flex-col-reverse" : "flex-col"
      }  gap-5 justify-end items-stretch`}
    >
      <div className=" h-full flex flex-col gap-4 max-w-80">
        <h6 className=" text-lg font-semibold">{title}</h6>
        <p className=" text-grey_one-500 text-sm line-clamp-3">{description}</p>

        {is_blog && (
          <div className=" flex gap-4 items-center my-10 md:mt-16">
            <span className=" p-3 px-5 rounded-full bg-grey_one-500/10">
              {blog_category}
            </span>
            <span>{blog_read_time} min read</span>
          </div>
        )}
      </div>
      <Link
        href={url}
        className={`h-full ${
          is_blog ? "" : bg_image
        } ${bg_color} bg-contain bg-right-bottom bg-no-repeat rounded-t-lg min-h-52 h-full overflow-hidden w-full relative group`}
      >
        {is_blog && (
          <Image
            src={image_url ? image_url : "/image_placeholder.png"}
            alt={title}
            height={500}
            width={500}
            className="w-full h-full object-cover"
          />
        )}
        <div className=" aspect-square h-8 bg-black flex items-start justify-end absolute bottom-0 left-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-4 h-4  text-white"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
            />
          </svg>
        </div>
      </Link>
    </div>
  );
}
