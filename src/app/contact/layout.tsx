import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
    title: "프로젝트 문의 | ASB GlassFloor Korea",
    description: "GLOBE는 ASB GlassFloor 한국 공식 파트너로 LED 스포츠 플로어와 스마트코트 솔루션을 제공합니다.",
    path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return children;
}
