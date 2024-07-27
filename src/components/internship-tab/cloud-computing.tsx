import Image from "next/image";

export default function CloudComputingTab() {
  return (
    <div className="w-full flex flex-col gap-16">
      <div className=" w-full flex flex-col gap-4">
        <h3 className=" text-2xl md:text-4xl font-semibold">
          We support progression from entry-level to senior roles
        </h3>
        <p className=" text-grey_one-500">
          At Mindwalks we are dedicated to helping employees grow
          professionally, providing a clear progression from entry-level to
          senior roles.
        </p>
        <p className=" text-grey_one-500">
          We invest in our team members&apos; future, offering opportunities for
          advancement from entry-level to senior leadership positions{" "}
        </p>
      </div>
      <div className="w-full grid grid-cols-2 gap-10">
        <Image
          src={"/cloud-computing-tab-img-1.png"}
          alt={"mobile app development"}
          height={1000}
          width={1000}
          className=" h-auto w-full"
        />
        <Image
          src={"/cloud-computing-tab-img-2.png"}
          alt={"mobile app development"}
          height={1000}
          width={1000}
          className=" h-auto w-full"
        />
      </div>
    </div>
  );
}
