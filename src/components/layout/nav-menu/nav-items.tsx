import Link from "next/link";

import navList from "@/statics/assets/nav-items.json";
export default function NavItems() {
  return (
    <div className="flex gap-6 lg:gap-14 w-full">
      {navList.map((item) => {
        return (
          <div
            key={item?.title}
            className={`flex items-center gap-2 group cursor-pointer w-full relative text-nowrap`}
          >
            <Link
              href={item?.url}
              className="  group-hover:cursor-pointer transition-all z-10"
            >
              {item?.title}
            </Link>
            {item?.subMenu && (
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 group-hover:hidden  transition-all"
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
                  className="w-5 h-5 hidden group-hover:block  transition-all"
                >
                  <path
                    fillRule="evenodd"
                    d="M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}

            {item?.subMenu && (
              <div className=" absolute top-0 left-0 z-20 hidden group-hover:flex w-full ">
                <div className="mt-16 flex justify-center p-3 rounded-lg w-full shadow-md backgrop-bg-filter h-lvh">
                  <div className=" flex flex-col gap-4 w-full px-3 max-w-screen-xl">
                    {item?.subMenuContent.map(
                      ({
                        id,
                        name,
                        url,
                      }: {
                        id: string;
                        name: string;
                        url: string;
                      }) => {
                        return (
                          <div
                            key={id}
                            className=" group/category grid grid-cols-2"
                          >
                            <Link
                              href={url}
                              className=" w-full h-fit hover:border-green-500 hover:text-green-500 border-b transition-all font-semibold "
                            >
                              {name}
                            </Link>
                          </div>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
