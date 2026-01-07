import React from "react";
import franciscoImg2 from './assets/francisco-2.JPG';

export default function AboutMe() {
  return (
    <section className="px-4 lg:py-18 py-8 bg-neutral-800">
        <h3 className="font-bold lg:text-5xl text-3xl lg:px-12 py-4 text-neutral-100">About Me</h3>
        <div className="lg:flex lg:gap-12 lg:m-12 justify-center items-center">
            <div className="min-w-[12rem] lg:min-w-[36rem]">
                <img src={franciscoImg2} alt="Francisco Cuevas" className="rounded-lg  shadow-lg shadow-black/30"/>
            </div>
            <div>
                <p className="text-4xl py-4 text-neutral-100">Hello there! 👋</p>
                <p className="text-md py-4 text-neutral-100">
                   My name is Francisco and I am a frontend-focused full-stack developer with strong ownership 
                   of React architecture, TypeScript, and API-driven user interfaces. I build production applications 
                   with complex state, role-based access, and accessible, performance-optimized design.
                </p>
                <p className="text-md py-4 text-neutral-100">
                    While my strength is frontend engineering, I’m comfortable working across the stack — integrating 
                    REST APIs, navigating Next.js server/client boundaries, and implementing authentication and SQL-backed 
                    data models using Supabase.
                </p>
                <p className="text-md py-4 text-neutral-100">
                    I’ve shipped applications across nonprofit, healthcare, and SaaS contexts, collaborating in issue-driven 
                    teams and owning features from design through deployment.
                </p>
                <p className="text-md py-4 text-neutral-100">
                    I do my best work on teams that value frontend quality and appreciate engineers who understand how data, 
                    APIs, and authorization shape the user experience.
                </p>

            </div>
        </div>
    </section>
  );
}