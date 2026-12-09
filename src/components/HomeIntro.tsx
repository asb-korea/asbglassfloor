// 홈 첫 영상 바로 아래 한글 소개.
// 검색엔진이 홈을 "ASB 글라스플로어", "ASB 스마트코트", "주식회사 글로브", "LED 코트"로 찾을 수 있도록
// 화면에 보이는 글로 둡니다. 문장은 사이트에 이미 있는 설명(홈 설명문, 체험ZONE 종목, 풀LED 소개, NBA 사례)에서 가져왔습니다.
export default function HomeIntro() {
    return (
        <section className="bg-white px-5 pb-2 pt-16 text-black md:px-6 md:pb-6 md:pt-[104px]">
            <div className="mx-auto max-w-[1180px]">
                <p className="mb-[46px] text-[13px] font-semibold leading-none tracking-[0.22em] text-neonCyan">
                    ASB GLASSFLOOR KOREA
                </p>
                <h2 className="mb-[44px] text-[25px] font-extrabold leading-[1.38] tracking-[-0.01em] md:mb-[54px] md:text-[38px]">
                    <span className="whitespace-nowrap">ASB 글라스플로어</span> ·{" "}
                    <span className="whitespace-nowrap">ASB 스마트코트</span>
                    <br />
                    <span className="whitespace-nowrap">한국 공식 파트너,</span>{" "}
                    <span className="whitespace-nowrap">주식회사 글로브</span>
                </h2>
                <p className="mb-[34px] max-w-[860px] text-[15px] leading-[1.85] text-gray-600 md:text-[17px]">
                    주식회사 글로브(GLOBE)는 독일 ASB GlassFloor(ASB 글라스플로어)의 한국 공식 파트너로, LED 스포츠 플로어와 스마트코트 솔루션을 제공합니다.
                </p>
                <p className="max-w-[860px] text-[15px] leading-[1.85] text-gray-600 md:text-[17px]">
                    ASB 스마트코트는 강화 유리 바닥 아래 LED 라인을 터치 한 번으로 바꿔, 한 체육관에서 농구·배구·배드민턴·핸드볼·풋살 코트를 운영하는 LED 코트입니다. 코트 전체가 디지털 화면이 되는 ASB 풀LED 스마트코트는 NBA All-Star 2024의 LED 농구장으로 쓰였습니다.
                </p>
                <div className="mt-[74px] h-px bg-gray-200 md:mt-[98px]" />
            </div>
        </section>
    );
}
