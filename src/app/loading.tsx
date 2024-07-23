import Image from "next/image";

export default function Loading() {
  return (
    <div className="w-full h-screen overflow-hidden z-10 flex justify-center items-center absolute top-0 left-0 bg-white">
      <div className=" flex flex-col gap-2">
        <Image
          src="/logo.svg"
          alt="Mindwalks"
          height={500}
          width={500}
          className=" w-20 h-auto"
        />
        <h6 className=" font-bold text-lg">
          mind
          <span className=" font-normal">walks</span>
        </h6>
      </div>
      <div className=" absolute top-0 left-0 w-full h-screen bg-primary-500 loader-ctn"></div>
      <div className=" absolute top-0 left-0 w-full h-screen bg-primary-500 loader-ctn-2"></div>
    </div>
  );
}
