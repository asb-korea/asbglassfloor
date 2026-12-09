"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, VolumeX, ArrowDown } from "lucide-react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

// Final Project Data based on User Request
// Mapped to actual existing files in public/
const projects = [
    {
        type: "L",
        title: "NBA All-Star 2024",
        location: "Indianapolis, USA",
        image: "/NBA/NBA-AS24-LED-Court-Collage.png",
        slug: "NBA-AS24-LED-Court-Collage"
    },
    {
        type: "L",
        title: "FIBA U19 Women’s World Cup",
        location: "Madrid, Spain",
        image: "/FIBA U19 Women’s World Cup/SCS3391-scaled.jpg.webp",
        slug: "FIBA-U19-Womens-World-Cup"
    },
    {
        type: "M",
        title: "OYM",
        location: "Zug, Swiss",
        image: "/OYM/OYM_swiss.jpg",
        slug: "OYM-College"
    },
    {
        type: "L",
        title: "University of Kentucky",
        location: "Lexington, USA",
        image: "/Kentucky_BBM/Kenturky BBM_1.jpeg",
        slug: "University-of-Kentucky"
    },

    {
        type: "M",
        title: "BallsportARENA Dresden",
        location: "Dresden, Germany",
        image: "/Dresden/Dresden_M.jpg",
        slug: "BallsportARENA-Dresden"
    },
    {
        type: "L",
        title: "BMW Park",
        location: "Munich, Germany",
        image: "/BMW/BMW Park_3.jpg",
        slug: "FC-Bayern-Munich"
    },
    {
        type: "M",
        title: "Oxford University",
        location: "Wellington Square, UK",
        image: "/University of oxford/asb_referenzen_oxford_03.jpg",
        slug: "Oxford-University"
    },
    {
        type: "L",
        title: "OAKA Arena",
        location: "Athens, Greece",
        image: "/OAKA/asb-glassfloor-bcl-final-four-2024-03.jpg.webp",
        slug: "OAKA-Arena"
    },
    {
        type: "M",
        title: "Private Estate, London",
        location: "London, UK",
        image: "/London/London1.jpeg",
        slug: "Private-Estate-London"
    }
];

const categories = ["ALL", "ASB 스마트코트", "풀LED 스마트코트"];

export default function ReferencesPage() {
    const [activeFilter, setActiveFilter] = useState("ALL");
    const [isMuted, setIsMuted] = useState(true);
    const heroRef = useRef<HTMLDivElement>(null);
    const bridgeRef = useRef<HTMLElement>(null);
    const scannerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    const toggleMute = () => {
        setIsMuted((prev) => !prev);
    };

    const scrollToContent = () => {
        if (!bridgeRef.current) return;

        const navigationOffset = window.innerWidth < 768 ? 80 : 104;
        const bridgeTop = bridgeRef.current.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
            top: bridgeTop - navigationOffset,
            behavior: "smooth"
        });
    };

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = isMuted;
            if (!isMuted) {
                videoRef.current.volume = 1.0;
            }
        }
    }, [isMuted]);

    // Filtering Logic
    const filteredProjects = activeFilter === "ALL"
        ? projects
        : projects.filter(project => {
            if (activeFilter === "ASB 스마트코트") return project.type === "M";
            if (activeFilter === "풀LED 스마트코트") return project.type === "L";
            return true;
        });

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (scannerRef.current) {
                gsap.fromTo(scannerRef.current,
                    { x: "-100%" },
                    {
                        x: "100%",
                        duration: 3,
                        ease: "power2.inOut",
                        repeat: -1,
                    }
                );
            }
        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className="min-h-screen bg-[#111] text-white font-sans selection:bg-neonCyan selection:text-black">

            {/* 1. Hero Section (Video Background) */}
            <section
                ref={heroRef}
                className="relative h-screen w-full overflow-hidden bg-deepGrey flex items-end justify-start text-left"
            >
                {/* Abstract Dark Glass Background */}
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/10 via-black/25 to-[#111]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[56.25vw] min-h-screen min-w-[177.77vh] opacity-80">
                        <video
                            ref={videoRef}
                            className="w-full h-full object-cover"
                            autoPlay
                            loop
                            muted={isMuted}
                            playsInline
                            src={encodeURI("/ASB Athletes Lab 2.0 – One Month In   New Location, Bigger Space, First Teams Inside.mp4")}
                        />
                    </div>
                </div>

                {/* Mute Toggle Button */}
                <button
                    onClick={toggleMute}
                    className="absolute bottom-8 right-8 z-30 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition-all duration-300 border border-white/20 group cursor-pointer"
                >
                    {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    <span className="text-sm font-medium tracking-wide">{isMuted ? "UNMUTE" : "MUTE"}</span>
                </button>
                {/* Bottom Gradient Fade */}
                <div className="pointer-events-none absolute bottom-0 left-0 z-10 h-80 w-full bg-gradient-to-t from-[#111] via-[#111]/85 to-transparent" />

                <div className="relative z-20 px-8 pb-16 max-w-6xl origin-bottom-left transform scale-[0.8]">
                    <h1 className="text-4xl md:text-7xl font-extrabold tracking-tighter text-white/90 mb-6 leading-none">
                        ASB 프로젝트
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 font-light tracking-wider">
                        세계 곳곳의 프로젝트를 통해 쌓아온 ASB GlassFloor의 경험과 기술력
                    </p>

                    {/* Signature LED Line */}
                    <div className="relative h-[1.1px] w-72 mt-12 bg-neonCyan/30 rounded-full shadow-[0_0_15px_#0ff] overflow-hidden">
                        <div ref={scannerRef} className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent" />
                    </div>

                    <div
                        onClick={scrollToContent}
                        className="group mt-12 inline-flex cursor-pointer items-center gap-2 text-gray-400 transition-colors duration-300 hover:text-white md:gap-3"
                    >
                        <div className="rounded-full border border-white/20 p-2 transition-colors group-hover:border-white md:p-3">
                            <ArrowDown className="h-4 w-4 animate-bounce md:h-6 md:w-6" />
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.2em] md:text-sm md:tracking-[0.3em]">Discover</span>
                    </div>
                </div>
            </section>

            {/* 2. Global References Bridge */}
            <section
                ref={bridgeRef}
                aria-labelledby="global-references-title"
                className="relative overflow-hidden bg-[#111] px-5 py-20 text-center text-white sm:px-8 sm:py-24 md:px-12 md:py-32 lg:py-36"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                    style={{
                        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 16%, black 68%, transparent 100%)",
                        maskImage: "linear-gradient(to bottom, transparent 0%, black 16%, black 68%, transparent 100%)",
                    }}
                >
                    <div
                        className="absolute inset-0 opacity-40"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(77, 159, 255, 0.105) 1px, transparent 1px), linear-gradient(90deg, rgba(77, 159, 255, 0.105) 1px, transparent 1px)",
                            backgroundSize: "64px 64px",
                        }}
                    />
                    <div className="references-world-map absolute inset-0">
                        <Image
                            src="/references/world-map-blueprint.png"
                            alt=""
                            fill
                            unoptimized
                            sizes="100vw"
                            className="object-contain"
                        />
                        <svg
                            className="references-map-points absolute inset-0 h-full w-full"
                            viewBox="0 0 1774 887"
                            preserveAspectRatio="xMidYMid meet"
                            aria-hidden="true"
                        >
                            <circle cx="350" cy="285" r="5" style={{ animationDelay: "-1s" }} />
                            <circle cx="430" cy="390" r="4" style={{ animationDelay: "-3s" }} />
                            <circle cx="505" cy="625" r="5" style={{ animationDelay: "-5s" }} />
                            <circle cx="885" cy="315" r="4" style={{ animationDelay: "-2s" }} />
                            <circle cx="1050" cy="430" r="5" style={{ animationDelay: "-6s" }} />
                            <circle cx="1270" cy="485" r="4" style={{ animationDelay: "-4s" }} />
                            <circle cx="1450" cy="350" r="5" style={{ animationDelay: "-7s" }} />
                            <circle cx="1515" cy="670" r="4" style={{ animationDelay: "-2.5s" }} />
                            <circle cx="245" cy="250" r="4" style={{ animationDelay: "-4.5s" }} />
                            <circle cx="300" cy="350" r="3.5" style={{ animationDelay: "-1.5s" }} />
                            <circle cx="390" cy="335" r="3.5" style={{ animationDelay: "-5.5s" }} />
                            <circle cx="455" cy="470" r="4" style={{ animationDelay: "-2.2s" }} />
                            <circle cx="535" cy="555" r="3.5" style={{ animationDelay: "-6.5s" }} />
                            <circle cx="555" cy="705" r="4" style={{ animationDelay: "-3.5s" }} />
                            <circle cx="760" cy="290" r="3.5" style={{ animationDelay: "-0.8s" }} />
                            <circle cx="820" cy="350" r="4" style={{ animationDelay: "-4.8s" }} />
                            <circle cx="930" cy="380" r="3.5" style={{ animationDelay: "-2.8s" }} />
                            <circle cx="900" cy="475" r="4" style={{ animationDelay: "-6.8s" }} />
                            <circle cx="960" cy="585" r="3.5" style={{ animationDelay: "-1.8s" }} />
                            <circle cx="1015" cy="690" r="4" style={{ animationDelay: "-5.8s" }} />
                            <circle cx="1120" cy="365" r="3.5" style={{ animationDelay: "-3.8s" }} />
                            <circle cx="1185" cy="455" r="4" style={{ animationDelay: "-0.5s" }} />
                            <circle cx="1325" cy="395" r="3.5" style={{ animationDelay: "-4.2s" }} />
                            <circle cx="1375" cy="470" r="4" style={{ animationDelay: "-2.4s" }} />
                            <circle cx="1425" cy="535" r="3.5" style={{ animationDelay: "-6.2s" }} />
                            <circle cx="1350" cy="605" r="4" style={{ animationDelay: "-3.2s" }} />
                            <circle cx="1580" cy="610" r="3.5" style={{ animationDelay: "-1.2s" }} />
                            <circle cx="1605" cy="735" r="4" style={{ animationDelay: "-5.2s" }} />
                        </svg>
                    </div>
                    <div className="absolute left-1/2 top-1/2 h-[70%] w-[82%] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 border border-[#4D9FFF]/10">
                        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[#4D9FFF]/10" />
                        <div className="absolute left-1/2 top-1/2 aspect-square h-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4D9FFF]/10" />
                    </div>
                    <div className="absolute inset-0 bg-black/25" />
                </div>

                <div className="relative z-10 mx-auto w-full max-w-7xl">
                    <span className="text-[10px] font-bold tracking-[0.24em] text-[#4D9FFF] sm:text-xs sm:tracking-[0.3em] md:tracking-[0.34em]">
                        GLOBAL REFERENCES
                    </span>
                    <h2
                        id="global-references-title"
                        className="mt-5 text-[clamp(1.75rem,7.5vw,2.25rem)] font-medium leading-[1.25] tracking-tight text-white sm:mt-6 md:text-[clamp(2.25rem,4vw,3.5rem)]"
                    >
                        250건 이상의 글로벌 프로젝트
                    </h2>
                    <p className="mx-auto mt-5 max-w-[78rem] text-sm leading-[1.85] text-white/65 sm:text-[15px] md:mt-6 md:text-base md:leading-[1.8]">
                        <span className="md:block">
                            국제 스포츠 대회부터 프로스포츠, 공공체육시설과 교육시설까지
                        </span>{" "}
                        <span className="md:block">
                            공간의 특성과 활용 목적에 맞춰 적용된 ASB GlassFloor의 프로젝트를 소개합니다
                        </span>
                    </p>
                </div>
            </section>

            {/* 3. Filter System (Restored) */}
            <section className="sticky top-0 z-40 bg-[#111]/90 px-6 py-12 backdrop-blur-md">
                <div className="container mx-auto max-w-[1700px] flex flex-wrap gap-4 items-center justify-center md:justify-start">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            className={`
                        px-8 py-3 text-sm font-bold tracking-widest transition-all duration-300 outline-none focus:outline-none
                        ${activeFilter === cat
                                    ? "text-white [text-shadow:0_0_15px_#FFE57F] scale-105"
                                    : "text-gray-400 hover:text-white hover:[text-shadow:0_0_10px_#FFE57F]"
                                }
                    `}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </section>

            {/* 4. Project Gallery Grid */}
            {/* Using strict custom styles matching request */}
            <section className="py-[40px] px-[20px] bg-[#111]">
                <div className="w-full max-w-[1700px] mx-auto">
                    {/* 
                        Grid Config:
                        - Desktop: 3 cols
                        - Tablet (<=1024px): 2 cols
                        - Mobile (<=768px): 1 col
                        - Gap: 20px
                    */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[60px]">
                        {filteredProjects.map((project, index) => (
                            <Link
                                key={index}
                                href={project.slug !== "#" ? `/references/${project.slug}` : "#"}
                                className="group relative block w-full aspect-[4/3] rounded-[8px] overflow-hidden bg-[#222] no-underline cursor-pointer"
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0 w-full h-full">
                                    <Image
                                        src={project.image}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-all duration-[600ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.1]"
                                    />
                                    <div className="absolute inset-0 bg-black/40 transition-opacity duration-300 group-hover:opacity-0" />
                                </div>

                                {/* LED Line Animation (Bottom) */}
                                <div className="absolute bottom-0 left-0 w-full h-[2px] scale-x-0 origin-left transition-transform duration-[400ms] ease-in-out z-40 group-hover:scale-x-100 overflow-hidden bg-[#FFE57F]/50 shadow-[0_0_15px_#FFE57F]">
                                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent animate-scan" />
                                </div>

                                {/* Gradient Overlay */}
                                {/* linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.4) 40%, transparent 100%) */}
                                <div
                                    className="absolute inset-0 z-10 flex flex-col justify-end p-[30px]"
                                    style={{
                                        background: "linear-gradient(to top, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.4) 40%, transparent 65%, transparent 100%)"
                                    }}
                                >

                                    {/* Content Wrapper for Hover Animation */}
                                    <div className="relative z-20 flex flex-col items-start transform transition-transform duration-500 cubic-bezier(0.25, 0.46, 0.45, 0.94) group-hover:-translate-y-[10px)">

                                        {/* Badge (New Style - No Background) */}
                                        <div className="inline-block mb-[12px]">
                                            <span
                                                className={`text-[0.75rem] font-bold tracking-[0.05em] ${project.type === "L" ? "text-rainbow-animate" : "text-white-shimmer"}`}
                                            >
                                                {project.type === "L" ? "풀LED 스마트코트" : "ASB 스마트코트"}
                                            </span>
                                        </div>

                                        <h3 className="text-white text-[1.5rem] font-bold mb-[8px] leading-[1.2] drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                                            {project.title}
                                        </h3>
                                        <p className="text-[#ccc] text-[0.95rem] font-light capitalize transition-colors duration-300 group-hover:text-white">
                                            {project.location}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
