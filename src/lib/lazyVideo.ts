// 화면 아래쪽 영상: 방문자가 가까이 오기 전에는 파일을 받지 않는다.
export type LazyVideoAttrs = {
    src: string | undefined;
    preload: "none" | "auto";
    autoPlay: boolean;
};

export function lazyVideoAttrs(near: boolean, src: string, autoPlay: boolean): LazyVideoAttrs {
    if (!near) return { src: undefined, preload: "none", autoPlay: false };
    return { src, preload: "auto", autoPlay };
}
