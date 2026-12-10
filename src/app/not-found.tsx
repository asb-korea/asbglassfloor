import Link from "next/link";
import type { Metadata } from "next";

// 없는 주소로 들어왔을 때 보이는 화면 (응답 코드는 404 그대로, 검색 제외는 Next가 자동으로 붙임)
export const metadata: Metadata = {
    title: "페이지를 찾을 수 없습니다 | ASB GlassFloor Korea",
};

const outline =
    "rounded-full border border-white/35 px-[30px] py-[15px] text-[15px] font-semibold text-white transition-colors hover:border-white";

export default function NotFound() {
    return (
        <section className="flex min-h-screen items-center justify-center bg-deepBlack px-6 pb-[104px] pt-[144px] text-center text-white">
            <div>
                <p className="mb-[50px] text-[15px] font-bold leading-none tracking-[0.3em] text-electricCyan">
                    404 · PAGE NOT FOUND
                </p>
                <h1 className="mb-[42px] text-[40px] font-extrabold">페이지를 찾을 수 없습니다</h1>
                <p className="mb-[68px] text-[17px] leading-[1.8] text-gray-400">
                    주소가 바뀌었거나 삭제된 페이지입니다.
                    <br />
                    아래 버튼으로 이동해 주세요.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    <Link
                        href="/"
                        className="rounded-full bg-electricCyan px-[30px] py-[15px] text-[15px] font-bold text-deepBlack transition-opacity hover:opacity-90"
                    >
                        홈으로
                    </Link>
                    <Link href="/references" className={outline}>
                        레퍼런스 보기
                    </Link>
                    <Link href="/contact" className={outline}>
                        프로젝트 문의
                    </Link>
                </div>
            </div>
        </section>
    );
}
