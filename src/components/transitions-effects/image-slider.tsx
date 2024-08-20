import mobileSnapShots from "@/statics/assets/7thcare-mobile.json";
import Image from "next/image";

export default function ImageSlider() {
  return (
    <div className="w-full flex justify-center items-center">
      <div className="flex flex-nowrap items-stretch transition-all">
        {mobileSnapShots.map((item, index) => (
          <div key={item?.id} className=" transition-all">
            <input
              type="radio"
              name="slide"
              id={`input_${item?.id}`}
              //   checked
              className="hidden internship-card-input"
              title="selction field"
              defaultChecked={index === 0 ? true : false}
            />
            <label
              htmlFor={`input_${item?.id}`}
              className="h-[450px] md:h-[600px] w-8 md:w-16 relative rounded-xl cursor-pointer overflow-hidden mx-1 md:mx-5 internship-card flex justify-center items-center shadow-2xl p-3"
            >
              <Image
                alt="image"
                src={item?.image}
                width={500}
                height={500}
                className=" w-auto h-full internship-image opacity-0"
              />
              <div className="absolute bottom-2 left-1 md:bottom-3 md:left-3 h-5 w-5 md:h-10 md:w-10 aspect-square rounded-full bg-primary-500 text-white text-sm md:text-lg md:p-2 text-center">
                {index + 1}
              </div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
