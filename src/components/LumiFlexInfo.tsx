"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";
import gsap from "gsap";
import LazyVideo from "@/components/LazyVideo";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LumiFlexInfo() {
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imageWrapperRef = useRef<HTMLDivElement>(null);

    const toggleMute = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            // Update state ONLY for UI icon update, not for controlling the video prop
            setIsMuted(videoRef.current.muted);
        }
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (!sectionRef.current || !imageWrapperRef.current || !textRef.current) return;

            // Image/Video Parallax & Fade (Same as ProjectCard)
            gsap.fromTo(imageWrapperRef.current,
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 2.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

            // Text Slide In (Same as ProjectCard)
            gsap.fromTo(textRef.current,
                { x: -30, opacity: 0 }, // Coming from left
                {
                    x: 0,
                    opacity: 1,
                    duration: 2.0,
                    ease: "power2.out",
                    delay: 0.4,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="relative flex w-full flex-col items-center bg-white pb-24 pt-28 md:pb-40 md:pt-80">
            <div className="mx-auto flex h-auto w-full max-w-[1920px] flex-col items-stretch gap-10 px-6 md:h-[750px] md:flex-row md:gap-12 md:px-20">

                {/* Left: Text Content */}
                <div ref={textRef} className="w-full md:w-1/3 flex flex-col gap-6 justify-start">
                    <div className="mb-4">
                        <h2 className="text-3xl font-medium text-black mb-6">ASB 풀LED 스마트코트</h2>
                        <div className="space-y-5 text-base leading-relaxed text-gray-600 break-keep md:space-y-6 md:text-justify md:text-lg">
                            <p>
                                ASB 풀LED 스마트코트는 평범했던 공간을 압도적인 시각적 경험이 펼쳐지는 다목적 무대로 변화시킵니다. 경기장, 각종 이벤트 홀, 그리고 프리미엄 스포츠 시설을 위한 가장 이상적인 솔루션입니다.
                            </p>
                            <p>
                                특수 강화 유리 아래 내장된 고해상도 LED 기술은 공간의 한계를 지워버립니다. 화려한 그래픽 연출부터 실시간 경기 데이터 송출, 광고, 그리고 관객을 매료시키는 몰입형 환경까지. 당신이 상상하는 모든 가능성을 바닥 위에 생생하게 구현해 보십시오.
                            </p>
                            <ul className="list-disc pl-5 space-y-2 mt-4">
                                <li>공간 전체를 스크린으로 활용하는 풀 LED 시스템</li>
                                <li>모든 스포츠와 이벤트에 맞춰 변경 가능한 유연한 설계</li>
                                <li>충격을 효과적으로 흡수하는 고내구성 ASB Glass 탄성</li>
                                <li>선수 안전을 최우선으로 설계된 정밀한 마찰력</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Right: Image Container (Placeholder) */}
                <div ref={imageWrapperRef} className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#111] shadow-2xl md:h-full md:w-2/3 md:aspect-auto">
                    {/* Floor Texture */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />

                    {/* Reflections/Glow */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none z-10" />

                    {/* Video Layer */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <LazyVideo
                            ref={videoRef}
                            src="/IGNITE THE COURT The Future of Sports Venues with ASB GlassFloor.mp4"
                            className="w-full h-full object-cover"
                            autoPlay
                            loop
                            // Use pure boolean attribute for initial load, DO NOT bind to isMuted state
                            muted
                            playsInline
                        />
                    </div>

                    {/* Mute Toggle Button */}
                    <button
                        onClick={toggleMute}
                        className="absolute bottom-6 left-6 z-30 p-3 rounded-full bg-black/50 backdrop-blur-md text-white hover:bg-black/70 transition-all duration-300 group-hover:scale-110"
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                    >
                        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </button>
                </div>

                <div className="absolute bottom-4 right-4 text-xs text-white/30 font-mono z-20">
                    ASB GlassFloor System v4.0
                </div>
            </div>
        </section>
    );
}
