import Image from "next/image";

export default function Loading() {
  return (
    <div className="w-full h-screen overflow-hidden z-10 flex justify-center items-center absolute top-0 left-0 bg-white">
      <div className=" flex flex-col gap-4">
        <Image
          src="/logo.svg"
          alt="Mindwalks"
          height={500}
          width={500}
          className=" w-24 h-auto"
        />
        <h6 className=" font-bold text-xl business_name_animate ">
          <span className="flicker">mind</span>{" "}
          <span className=" font-normal fast-flicker ">walks</span>
        </h6>
      </div>
      <div className=" absolute w-full h-screen bg-primary-500 loader-ctn"></div>
      <div className=" absolute w-full h-screen bg-primary-500 loader-ctn-2"></div>
    </div>
  );
}
