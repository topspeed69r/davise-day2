import React from "react";
import Head from "next/head";
import Hero from "@/components/hero";
import Stage1info from "@/components/Stage1info";
import Stage2 from "@/components/Stage2";
import Stage3 from "@/components/Stage3";

export default function Home() {
  return (
    <>
      <Head>
        <title>NITD Mess</title>
        <meta name="description" content="Current Menu Rating" />
      </Head>

      <div className="min-h-screen bg-gray-900">
        <Hero />

        <div className="mt-8 flex justify-center">
          <Stage1info />
        </div>

        <div className="mt-8 flex justify-center">
          <Stage2 />
        </div>

        <div className="mt-8 flex justify-center">
          <Stage3 />
        </div>

      </div>
    </>
  );
}