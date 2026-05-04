"use client"
import SectionTitle from "@/components/SectionTitle";
import { useThemeContext } from "@/context/ThemeContext";
import { companiesLogo } from "@/data/companiesLogo";
import { featuresData } from "@/data/featuresData";
import { FaqSection } from "@/sections/FaqSection";
import Pricing from "@/sections/Pricing";
import { VideoIcon } from "lucide-react";
import Marquee from "react-fast-marquee";

export default function Page() {
    const { theme } = useThemeContext();
    return (
        <>
            <div className="flex flex-col items-center justify-center text-center px-4 bg-[url('/assets/light-hero-gradient.svg')] dark:bg-[url('/assets/dark-hero-gradient.svg')] bg-no-repeat bg-cover">
                <div className="flex flex-wrap items-center justify-center gap-3 p-1.5 pr-4 mt-46 rounded-full border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-600/20">
                    <div className="flex items-center -space-x-3">
                        <div className="size-7 rounded-full bg-slate-300 border border-white" />
                        <div className="size-7 rounded-full bg-slate-400 border border-white" />
                        <div className="size-7 rounded-full bg-slate-500 border border-white" />
                    </div>
                    <p className="text-xs">Trusted by 450+ creators and indie teams</p>
                </div>
                <h1 className="mt-2 text-5xl leading-[1.2] md:text-[64px] md:leading-[76px] font-semibold max-w-2xl">
                    Build and launch your
                    <span className="bg-gradient-to-r from-[#923FEF] dark:from-[#C99DFF] to-[#C35DE8] dark:to-[#E1C9FF] bg-clip-text text-transparent"> premium landing page</span>
                </h1>
                <p className="text-base dark:text-slate-300 max-w-lg mt-2">
                    A conversion-focused Next.js layout for SaaS, agencies, and product launches, designed to be fast, clean, and easy to customize.
                </p>
                <div className="flex items-center gap-4 mt-8">
                    <button className="bg-purple-600 hover:bg-purple-700 transition text-white rounded-md px-6 h-11">
                        Start with this design
                    </button>
                    <button className="flex items-center gap-2 border border-purple-900 transition text-slate-600 dark:text-white rounded-md px-6 h-11">
                        <VideoIcon strokeWidth={1} />
                        <span>Preview sections</span>
                    </button>
                </div>
                <h3 className="text-base text-center text-slate-400 mt-28 pb-14 font-medium">
                    Built with modern standards your buyers care about
                </h3>
                <Marquee className="max-w-5xl mx-auto" gradient={true} speed={25} gradientColor={theme === "dark" ? "#000" : "#fff"}>
                    <div className="flex items-center justify-center">
                        {[...companiesLogo, ...companiesLogo].map((company, index) => (
                            <span
                                key={index}
                                className="mx-3 px-5 py-2 rounded-full border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-800/50 text-sm font-medium"
                            >
                                {company.name}
                            </span>
                        ))}
                    </div>
                </Marquee>
            </div>

            <SectionTitle text1="FEATURES" text2="Built for real product launches" text3="Each section is optimized for clarity, speed, and higher conversion." />

            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-4 mt-10 px-6 md:px-16 lg:px-24 xl:px-32">
                {featuresData.map((feature, index) => (
                    <div key={index} className="p-6 rounded-xl space-y-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/20 max-w-80 md:max-w-66">
                        <h3 className="text-base font-medium">{feature.title}</h3>
                        <p className="text-slate-400 line-clamp-2">{feature.description}</p>
                    </div>
                ))}
            </div>

            <Pricing />

            <FaqSection />

            <div className="flex flex-col items-center text-center justify-center mt-20">
                <h3 className="text-3xl font-semibold mt-16 mb-4">Ready to launch your next website faster?</h3>
                <p className="text-slate-600 dark:text-slate-200 max-w-xl mx-auto">
                    Use this polished foundation, replace content in minutes, and publish a professional page with confidence.
                </p>
                <div className="flex items-center gap-4 mt-8">
                    <button className="bg-purple-600 hover:bg-purple-700 transition text-white rounded-md px-6 h-11">
                        Get this template
                    </button>
                    <button className="border border-purple-900 transition text-slate-600 dark:text-white rounded-md px-6 h-11">
                        View live preview
                    </button>
                </div>
            </div>

        </>
    );
}
