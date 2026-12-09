"use client";

import React, { use, useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import gsap from "gsap";
import GalleryCarousel from "@/components/ui/GalleryCarousel";
import { projectData } from "@/data/referenceProjects";


interface PageProps {
    params: Promise<{ slug: string }>;
}

export default function ReferenceDetailPage({ params }: PageProps) {
    const { slug } = use(params);
    const project = projectData[slug];

    const [isHeroMuted, setIsHeroMuted] = useState(true);
    const [isContentMuted, setIsContentMuted] = useState(true);

    // Animation Refs
    const heroImageRef = useRef<HTMLImageElement>(null);
    const heroTextRef = useRef<HTMLDivElement>(null);
    const heroOverlayRef = useRef<HTMLDivElement>(null);
    const scannerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // 1. Strong Image Entry (Scale Down + Fade In)
            if (heroImageRef.current) {
                tl.fromTo(heroImageRef.current,
                    { scale: 1.3, opacity: 0 },
                    {
                        scale: 1,
                        opacity: 1,
                        duration: 2.5,
                        ease: "power3.out"
                    }
                );
            }
            // 2. Overlay Fade In
            if (heroOverlayRef.current) {
                tl.fromTo(heroOverlayRef.current,
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: 1.5,
                        ease: "power2.out"
                    },
                    "-=2.0"
                );
            }
            // 3. Strong Text Stagger (Slide Up + Fade In)
            if (heroTextRef.current) {
                const textElements = gsap.utils.toArray(heroTextRef.current.children);
                tl.fromTo(textElements,
                    { y: 100, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.5,
                        stagger: 0.15,
                        ease: "power4.out"
                    },
                    "-=1.5"
                );
            }

            // LED Scanner Loop Animation
            if (scannerRef.current) {
                gsap.fromTo(scannerRef.current,
                    { x: "-100%" },
                    {
                        x: "100%",
                        duration: 2,
                        repeat: -1,
                        ease: "linear"
                    }
                );
            }

        });

        return () => ctx.revert();
    }, []);

    if (!project) {
        return (
            <div className="min-h-screen bg-deepBlack text-white flex flex-col items-center justify-center">
                <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
                <Link href="/references" className="text-neonCyan hover:underline">
                    Back to References
                </Link>
            </div>
        );
    }

    const scrollToContent = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth"
        });
    };

    return (
        <main className="min-h-screen bg-deepBlack text-white selection:bg-neonCyan selection:text-black">
            {/* Hero Section */}
            <section className="relative h-screen w-full overflow-hidden">
                <div ref={heroImageRef} className="absolute inset-0 w-full h-full">
                    {project.video ? (
                        <video
                            src={project.video}
                            autoPlay
                            loop
                            muted={isHeroMuted}
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    )}
                </div>

                <div ref={heroOverlayRef} className="absolute inset-0 z-10 opacity-0">
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-deepBlack via-transparent to-transparent" />
                </div>



                <div ref={heroTextRef} className="absolute bottom-0 left-0 z-20 w-full max-w-5xl p-6 md:p-16">
                    <span className="mb-4 inline-block rounded-full border border-neonCyan/30 bg-black/50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-neonCyan opacity-0 backdrop-blur-sm md:text-sm">
                        {project.category}
                    </span>
                    <h1 className="mb-4 text-4xl font-extrabold leading-none tracking-tighter opacity-0 sm:text-5xl md:text-7xl">
                        {project.title}
                    </h1>
                    <div className="flex flex-wrap gap-4 text-base font-light text-gray-300 opacity-0 md:gap-8 md:text-xl">
                        <span className="flex items-center gap-2">
                            📍 {project.location}
                        </span>
                        <span className="flex items-center gap-2">
                            📅 {project.year}
                        </span>
                    </div>

                    <div
                        onClick={scrollToContent}
                        className="group mt-10 inline-flex cursor-pointer items-center gap-2 text-gray-400 opacity-0 transition-colors duration-300 hover:text-white md:gap-3"
                    >
                        <div className="rounded-full border border-white/20 p-2 transition-colors group-hover:border-white md:p-3">
                            <ArrowDown className="h-4 w-4 animate-bounce md:h-6 md:w-6" />
                        </div>
                        <span className="text-xs uppercase tracking-[0.26em] md:text-sm md:tracking-[0.3em]">Discover</span>
                    </div>

                </div>

                {/* Hero Video Mute Toggle */}
                {project.video && (
                    <button
                        onClick={() => setIsHeroMuted(!isHeroMuted)}
                        className="absolute bottom-8 right-8 z-30 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition-all duration-300 border border-white/20 group cursor-pointer"
                    >
                        {isHeroMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                        <span className="text-sm font-medium tracking-wide">{isHeroMuted ? "UNMUTE" : "MUTE"}</span>
                    </button>
                )}
            </section>

            {/* Content Section */}
            <section className="py-24 px-6 md:px-20 container mx-auto max-w-6xl flex flex-col items-center">

                {/* Main Video */}
                <div className="relative mb-16 aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-black shadow-2xl md:-ml-[10%] md:w-[120%]">
                    {(project.contentVideo || project.video) ? (
                        <video
                            src={project.contentVideo || project.video}
                            autoPlay
                            loop
                            muted={isContentMuted}
                            playsInline
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full relative">
                            <Image
                                src={project.image}
                                alt="Main content"
                                fill
                                className="object-cover"
                            />
                            {/* Optional: Add a play button overlay if it's just an image to look like a paused video? No, just image is fine. */}
                        </div>
                    )}

                    {/* Content Video Mute Toggle */}
                    {(project.contentVideo || project.video) && (
                        <button
                            onClick={() => setIsContentMuted(!isContentMuted)}
                            className="absolute bottom-6 right-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/80 transition-all duration-300 border border-white/20 group"
                        >
                            {isContentMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                            <span className="text-xs font-bold tracking-widest uppercase">
                                {isContentMuted ? "UNMUTE" : "MUTE"}
                            </span>
                        </button>
                    )}
                </div>

                {/* Divider Line (LED Style) */}
                <div className="relative mb-16 h-[0.9px] w-[min(18rem,calc(100vw-3rem))] overflow-hidden rounded-full bg-[var(--color-led-line)]/30 shadow-[0_0_15px_var(--color-led-line)]">
                    <div ref={scannerRef} className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent" />
                </div>

                {/* Centered Text Content */}
                <div className="max-w-4xl text-center space-y-12">
                    {/* About Section */}
                    <div>
                        <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed whitespace-pre-line">
                            {project.about}
                        </div>
                    </div>
                </div>

                {/* Gallery Section */}
                {project.gallery && project.gallery.length > 0 && (
                    <div className="relative mb-16 mt-24 w-full md:mt-48 md:-ml-[10%] md:w-[120%]">
                        <GalleryCarousel images={project.gallery} />
                    </div>
                )}

                {/* About the Project Section */}
                {project.aboutProject && (
                    <div className="mt-20 w-full md:mt-24 md:-ml-[10%] md:w-[120%]">
                        <div className="flex flex-col gap-12 md:flex-row md:gap-64">
                            {/* Left Column: Title */}
                            <div className="flex-shrink-0">
                                <h2 className="text-4xl md:text-5xl font-light text-white mb-8">About the Project</h2>
                                <div className="h-px w-24 bg-gray-500"></div>
                            </div>

                            {/* Right Column: Text & Button */}
                            <div className="flex-grow space-y-8 text-base leading-relaxed text-gray-100 md:text-lg">
                                {project.aboutProject.map((paragraph: string, idx: number) => (
                                    <p key={idx}>
                                        {paragraph}
                                    </p>
                                ))}

                                <div className="pt-8">
                                    <Link href="/contact" className="inline-flex bg-white px-6 py-4 text-sm font-bold tracking-[0.16em] text-black transition-colors hover:bg-gray-200 md:px-10 md:tracking-[0.2em]">
                                        MAKE AN INQUIRY
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


            </section>
        </main >
    );
}
