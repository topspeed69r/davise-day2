import Image from "next/image";
import Hero from "@/components/hero";
import Stage1info from "@/components/stage1info";

export default function Home() {
  return (
    <div className="bg-gray-900">
      <Hero/>
      <div className="mt-1 flex items-center justify-center">
        <Stage1info/>
      </div>
    </div>
  );
}
