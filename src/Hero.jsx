import React from "react";
import franciscoImg from './assets/francisco.jpg';
import blob from './assets/vecteezy_color-blob-banner_21971655.png'

export default function Hero() {
  return (
    <section className="lg:flex justify-center text-center lg:p-24 px-4 py-10 lg:gap-10 bg-neutral-900 lg:h-156 items-center">
        <div className="flex justify-center">
            {/* <img src={franciscoImg} alt="Francisco Cuevas" className="rounded-full max-w-60 lg:max-w-100"/> */}
            <div
              style={{
                // backgroundBlendMode: 'color-dodge',
                WebkitMaskImage: `url(${blob})`,
                WebkitMaskRepeat: 'no-repeat',
                WebkitMaskSize: 'contain',
                maskImage: `url(${blob})`,
                maskType: 'alpha',
                maskRepeat: 'no-repeat',
                maskSize: 'contain',
                backgroundImage: `url(${franciscoImg})`,
                backgroundSize: 'cover',
                filter: 'contrast(1.1)',
                // animation: 'spin-slow 20s linear infinite',
              }}
              className="min-w-[20rem] lg:min-w-[26rem] h-80 lg:h-100"
            />
            {/* <div className={`mask-[url(${blob})] bg-[url(${franciscoImg})] w-80 h-80 bg-red-100`}></div> */}
        </div>
        <div className="flex flex-col justify-center">
            <h2 className="lg:text-7xl text-4xl lg:py-6 font-bold text-neutral-200 text-shadow-lg/60 text-shadow-neutral-950">Francisco Cuevas</h2>
            <p className="lg:text-2xl text-sm tracking-[.125rem] font-bold py-2 text-neutral-300">Frontend-Focused FullStack Developer</p>
            <p className="lg:text-2xl text-sm tracking-[.1rem] font-semibold py-2 text-neutral-200">React | TypeScript | Next.js | Tailwind CSS
            </p>
        </div>
    </section>
  );
}