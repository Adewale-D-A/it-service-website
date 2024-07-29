import Link from "next/link";

import navList from "@/statics/assets/nav-items.json";
export default function NavItems() {
  return (
    <div className="flex gap-6 lg:gap-14 w-full">
      {navList.map((item) => {
        return (
          <div
            key={item?.title}
            className={`flex items-center gap-2 group cursor-pointer w-full text-nowrap hover:border-b hover:border-primary-500 pb-3 transition-colors`}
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
              <div className=" absolute top-0 left-0 z-20 hidden group-hover:flex">
                <div className="h-[100vh] w-[100vw] fixed top-20 left-0 backgrop-bg-filter"></div>
                <div className="mt-16 flex justify-center rounded-lg shadow-md z-10 w-1vw">
                  <div className=" flex flex-col gap-4 w-full px-3 max-w-screen-xl font-semibold bg-[#E6E6EF]">
                    {item?.subMenuContent.map((childOne) => {
                      return (
                        <div
                          key={childOne?.id}
                          className=" group/category grid grid-cols-3 border-b border-grey_one-500 py-10 gap-16 text-wrap"
                        >
                          <Link
                            href={childOne?.url}
                            className=" w-full h-fit capitalize transition-all text-primary-500  "
                          >
                            {childOne?.name}
                          </Link>
                          <div className=" flex flex-col gap-5  max-w-72 ">
                            {childOne?.subContentOne.map((value) => {
                              return (
                                <div key={value?.id}>
                                  {value?.description ? (
                                    <div className="flex flex-col gap-4">
                                      <Link
                                        href={value?.url}
                                        className=" w-full h-fit  transition-all underline "
                                      >
                                        {value?.name}
                                      </Link>
                                      <Link
                                        href={value?.url}
                                        className=" w-full h-fit  transition-all font-normal  "
                                      >
                                        {value?.description}
                                      </Link>
                                    </div>
                                  ) : (
                                    <Link
                                      href={value?.url}
                                      className=" w-full h-fit  transition-all underline"
                                    >
                                      {value?.name}
                                    </Link>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          <div className=" flex flex-col gap-4  max-w-72 ">
                            {childOne?.subContentTwo.map((value) => {
                              return (
                                <div key={value?.id}>
                                  {value?.description ? (
                                    <div className="flex flex-col gap-4">
                                      <Link
                                        href={value?.url}
                                        className=" w-full h-fit  transition-all underline "
                                      >
                                        {value?.name}
                                      </Link>
                                      <Link
                                        href={value?.url}
                                        className=" w-full h-fit  transition-all font-normal  "
                                      >
                                        {value?.description}
                                      </Link>
                                    </div>
                                  ) : (
                                    <Link
                                      href={value?.url}
                                      className=" w-full h-fit  transition-all underline"
                                    >
                                      {value?.name}
                                    </Link>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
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
