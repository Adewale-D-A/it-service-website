import Image from "next/image";

export default function Logo() {
  return (
    <div className=" text-primary-500 flex items-center gap-2">
      <Image
        src={"/logo.svg"}
        height={200}
        width={200}
        alt="mindwalks"
        className=" w-8 aspect-square"
      />
      <h6 className=" font-bold text-xl">
        mind<span className=" font-normal">walks</span>
      </h6>
    </div>
  );
}
