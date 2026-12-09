
import ProductHero from "@/components/products/ProductHero";
import TrySystemDemo from "@/components/TrySystemDemo";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
    title: "Try Our System | ASB GlassFloor",
    description: "ASB 스마트코트 데모: 단 한 번의 터치로 다양한 스포츠 종목을 자유롭게 전환해 보세요.",
    keywords: [
        "ASB GlassFloor demo",
        "ASB 스마트코트 데모",
        "멀티스포츠 시스템 체험",
        "LED 라인 전환",
        "스마트코트 시뮬레이션",
        "인터랙티브 스포츠 코트",
    ],
    path: "/try-our-system",
});

export default function TryOurSystemPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-electricCyan selection:text-white">
            <ProductHero
                title="Try Our System"
                videoSrc="/ASB GlassFloor Athletes Lab 2.0 in Orlando.mp4"
            />
            <TrySystemDemo />
        </main>
    );
}
