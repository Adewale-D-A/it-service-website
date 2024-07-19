import LinkButton from "@/components/buttons/links";
import TextChangeEffect from "@/components/transitions-effects/text-change";
import ParticleAnimation from "@/components/particle-animation";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center justify-center gap-10">
      <section className="w-full grid grid-cols-2 gap-10 max-w-screen-xl px-5 md:px-10 my-16">
        <div className=" flex flex-col gap-10">
          <div className="text-6xl font-bold  leading-tight">
            <h2 className="">We build </h2>
            <TextChangeEffect />
            <h2>
              wtih on demand <br />
              engineering team
            </h2>
          </div>
          <p>
            We are dedicated in providing state-of-the-art IT solutions with a
            focus on innovation, reliability and performance. With deep industry
            expertise and a commitment to excellence, we transform your vision
            into reality, ensuring precision and superior outcomes every step of
            the way.
          </p>
          <LinkButton url="#">Let's talk</LinkButton>
        </div>
        <div className="">
          <ParticleAnimation />
        </div>
      </section>
    </main>
  );
}
