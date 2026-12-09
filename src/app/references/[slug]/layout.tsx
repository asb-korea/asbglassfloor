import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { projectData, LISTED_REFERENCE_SLUGS } from "@/data/referenceProjects";

// 검색 결과에 보일 설명: 사례 소개 글(about)의 앞부분을 문장 단위로 자릅니다.
function summary(text: string, max = 155): string {
    const flat = text.replace(/\s+/g, " ").trim();
    if (flat.length <= max) return flat;
    const cut = flat.slice(0, max);
    const end = Math.max(cut.lastIndexOf("다."), cut.lastIndexOf(". "));
    return end > 60 ? cut.slice(0, end + (cut[end] === "다" ? 2 : 1)) : cut.trimEnd() + "…";
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = projectData[slug];
    if (!project) return { robots: { index: false, follow: true } };
    return pageMeta({
        title: `${project.title} | ASB GlassFloor 시공 사례`,
        description: summary(String(project.about ?? "")),
        path: `/references/${slug}`,
        // 목록에 없는 숨은 사례는 검색에 안 나오게 합니다.
        noindex: !LISTED_REFERENCE_SLUGS.includes(slug),
    });
}

export default function ReferenceDetailLayout({ children }: { children: React.ReactNode }) {
    return children;
}
