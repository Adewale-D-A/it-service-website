import Image from "next/image";

export default function SoftwareEngineeringTab() {
  return (
    <div className="w-full flex flex-col gap-16">
      <div className=" w-full flex flex-col gap-4">
        <h3 className=" text-2xl md:text-4xl font-semibold">
          We build and develop
        </h3>
        <p className=" text-grey_one-500">
          We craft and engineer pioneering IT solutions that cater to your
          unique business needs, we deliver custom solutions that drive growth
          and efficiency. From conceptualization to deployment, we manage every
          aspect of the development process with precision and excellence.
        </p>
      </div>
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10">
        <Image
          src={"/product-management-tab-img-1.png"}
          alt={"mobile app development"}
          height={1000}
          width={1000}
          className=" h-auto w-full"
        />
        <Image
          src={"/product-management-tab-img-2.png"}
          alt={"mobile app development"}
          height={1000}
          width={1000}
          className=" h-auto w-full"
        />
      </div>
    </div>
  );
}
