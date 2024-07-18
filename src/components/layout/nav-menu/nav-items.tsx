import Link from "next/link";

export default function NavItems() {
  return (
    <div className="flex gap-14">
      {[
        {
          title: "What we do",
          url: "#",
          subMenu: false,
          subMenuContent: [],
        },
        {
          title: "Case Study",
          url: "#",
          subMenu: false,
          subMenuContent: [],
        },
        {
          title: "Internship",
          url: "#",
          subMenu: false,
          subMenuContent: [],
        },
        {
          title: "About Us",
          url: "#",
          subMenu: false,
          subMenuContent: [],
        },
      ].map((item) => {
        return (
          <div
            key={item?.title}
            className={` flex items-center gap-2 group cursor-pointer relative`}
          >
            <Link
              href={item?.url}
              className=" group-hover:bg-primary-500 group-hover:cursor-pointer transition-all z-10"
            >
              {item?.title}
            </Link>{" "}
            {item?.subMenu && (
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 group-hover:hidden group-hover:bg-primary-500 transition-all"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.53 16.28a.75.75 0 0 1-1.06 0l-7.5-7.5a.75.75 0 0 1 1.06-1.06L12 14.69l6.97-6.97a.75.75 0 1 1 1.06 1.06l-7.5 7.5Z"
                    clipRule="evenodd"
                  />
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 hidden group-hover:block group-hover:bg-primary-500 transition-all"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
