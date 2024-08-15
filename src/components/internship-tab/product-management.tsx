import WhyChooseUse from "../why-choose-us";

export default function ProductManagementTab() {
  return (
    <div className="w-full flex flex-col gap-5">
      <div className=" w-full flex flex-col gap-4">
        <h3 className=" text-2xl md:text-4xl font-semibold">
          Why choose Mindwalks
        </h3>
        <p className=" text-grey_one-500">
          Choosing Mindwalks means choosing innovation, reliability, and
          expertise in the digital realm. We stand out for our deep
          understanding of diverse tech ecosystems, from fintech to healthtech
          to Edtech to Proptech, and our ability to tailor solutions that drive
          tangible business outcomes. Our commitment to excellence ensures that
          every project, whether in software development, IT infrastructure, or
          cybersecurity, is executed with precision and care. With Mindwalks,
          you gain a strategic partner dedicated to transforming challenges into
          opportunities, guiding your business towards sustained growth and
          success in a rapidly evolving market.
        </p>
      </div>
      <div className="w-full flex flex-col items-center gap-5 my-16">
        <WhyChooseUse />
      </div>
    </div>
  );
}
