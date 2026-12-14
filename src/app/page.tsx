import Hero from "@/components/Hero";
import CoreFeatures from "@/components/CoreFeatures";
import ProductShowcase from "@/components/ProductShowcase";
import MultiSportsDemo from "@/components/MultiSportsDemo";
import Partners from "@/components/Partners";
import FeaturedProjects from "@/components/FeaturedProjects";
import LumiFlexProjects from "@/components/LumiFlexProjects";
import LumiFlexInfo from "@/components/LumiFlexInfo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  title: "ASB 스마트코트 | 종목별 LED 라인이 변경되는 체육관 플로어 시스템",
  description:
    "버튼 하나로 농구·배드민턴·배구·핸드볼 라인을 바꾸는 LED 유리 체육관 바닥. 독일 ASB GlassFloor 한국 공식 파트너 글로브가 도입 상담을 도와드립니다. 문의 031-717-1180",
  keywords: [
    "ASB GlassFloor Korea",
    "ASB GlassFloor",
    "ASB 글라스플로어",
    "ASB 글래스플로어",
    "ASB 스마트코트",
    "스마트코트",
    "스마트짐",
    "스마트체육시설",
    "LED 스포츠 플로어",
    "글라스플로어",
    "스마트체육관",
    "멀티스포츠 코트",
    "체육관 바닥재",
    "농구장 바닥재",
    "FIBA 인증 바닥재",
    "GLOBE",
    "글로브코퍼레이션",
  ],
  openGraph: {
    title: "ASB 스마트코트 | 종목별 LED 라인이 변경되는 체육관 플로어 시스템",
    description:
      "버튼 하나로 농구·배드민턴·배구·핸드볼 라인을 바꾸는 LED 유리 체육관 바닥. 독일 ASB GlassFloor 한국 공식 파트너 글로브가 도입 상담을 도와드립니다. 문의 031-717-1180",
    url: "https://www.globecorp.co.kr",
    siteName: "ASB 스마트코트 · 글로브",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/asb-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ASB GlassFloor 풀LED 스포츠 코트",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ASB 스마트코트 | 종목별 LED 라인이 변경되는 체육관 플로어 시스템",
    description:
      "버튼 하나로 농구·배드민턴·배구·핸드볼 라인을 바꾸는 LED 유리 체육관 바닥. 독일 ASB GlassFloor 한국 공식 파트너 글로브가 도입 상담을 도와드립니다. 문의 031-717-1180",
    images: ["/asb-og-image.jpg"],
  },
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "ASB GlassFloor Korea",
  url: "https://www.globecorp.co.kr",
  description:
    "ASB GlassFloor 한국 공식 파트너 GLOBE의 메인페이지. 글라스플로어, LED 스포츠 플로어, 스마트코트, 스마트체육관, 멀티스포츠 코트 솔루션을 소개합니다.",
  about: [
    "ASB GlassFloor",
    "LED sports floor",
    "smart sports court",
    "스마트코트",
    "스마트짐",
    "스마트체육시설",
    "multi-sports floor",
    "glass sports flooring",
  ],
  primaryImageOfPage: "https://www.globecorp.co.kr/asb-og-image.jpg",
};




export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black selection:bg-electricCyan selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Hero />
      <CoreFeatures />
      <ProductShowcase />
      <MultiSportsDemo />
      <FeaturedProjects />
      <LumiFlexInfo />
      <LumiFlexProjects />
      <Partners />
    </main>
  );
}
