import Image from "next/image";

export default function STAiTab() {
  return (
    <div className="w-full flex justify-center items-center">
      <Image
        src={"/semantic_technology_and_AI.jpg"}
        alt="Semantic Technologies and AI"
        width={1000}
        height={1000}
        className=" h-atuo max-w-md rounded-md reflection"
      />
    </div>
  );
}
