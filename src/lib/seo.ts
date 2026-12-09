import type { Metadata } from "next";

// 공유 미리보기(카카오톡 등)에 쓰는 기본 이미지
const OG_IMAGE = { url: "/asb-og-image.jpg", width: 1200, height: 630, alt: "ASB GlassFloor" };

type PageMetaInput = {
    title: string;
    description: string;
    path: string; // 이 페이지 자신의 주소. 검색엔진에 "원본 페이지"로 알려 줍니다.
    keywords?: string[];
    noindex?: boolean;
};

// 페이지마다 제목·설명·대표 주소·공유 미리보기를 한 번에 맞춥니다.
export function pageMeta({ title, description, path, keywords, noindex }: PageMetaInput): Metadata {
    return {
        title,
        description,
        ...(keywords ? { keywords } : {}),
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            url: path,
            siteName: "ASB GlassFloor Korea",
            locale: "ko_KR",
            type: "website",
            images: [OG_IMAGE],
        },
        twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
        ...(noindex ? { robots: { index: false, follow: true } } : {}),
    };
}
