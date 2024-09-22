import Image from "next/image";

export default function Image3DEffect() {
  return (
    <div className="image3d h-96 w-full realtive my-16 md:my-32">
      {[
        {
          id: 1,
          image: "/internship-home-page.png",
        },
        {
          id: 2,
          image: "/internship-sign-up-page.png",
        },
        {
          id: 3,
          image: "/internship-login-page.png",
        },
        {
          id: 4,
          image: "/internship-data-page.png",
        },
      ].map(({ id, image }, index) => (
        <div
          key={id}
          className=" absolute top-0 left-0 w-full h-full reflection"
          style={
            {
              "--tag": `${index + 1}`,
            } as any
          }
        >
          <Image
            src={image}
            alt={"mobile app development"}
            height={1000}
            width={1000}
            className="absolute top-0 left-0 transition-all w-full h-full object-contain"
          />
        </div>
      ))}
    </div>
  );
}
