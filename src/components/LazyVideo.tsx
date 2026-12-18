"use client";

import { useCallback, useEffect, useRef, useState, type ComponentPropsWithoutRef, type Ref } from "react";
import { lazyVideoAttrs } from "@/lib/lazyVideo";

type LazyVideoProps = Omit<ComponentPropsWithoutRef<"video">, "src" | "preload"> & {
    src: string;
    ref?: Ref<HTMLVideoElement>;
};

// 페이지 아래쪽에 있는 영상용. 방문자가 한 화면 거리까지 오면 그때 파일을 받고 재생한다.
// 화면에 보이는 모습과 재생 방식(자동 재생·반복·무음)은 일반 <video>와 같다.
export default function LazyVideo({ src, ref, autoPlay = false, ...rest }: LazyVideoProps) {
    const elementRef = useRef<HTMLVideoElement | null>(null);
    const [near, setNear] = useState(false);

    const setRefs = useCallback(
        (element: HTMLVideoElement | null) => {
            elementRef.current = element;
            if (typeof ref === "function") ref(element);
            else if (ref) ref.current = element;
        },
        [ref],
    );

    useEffect(() => {
        const element = elementRef.current;
        if (!element || near) return;
        if (typeof IntersectionObserver === "undefined") {
            // 아주 오래된 브라우저: 바로 받는다(예전과 같음).
            const frame = requestAnimationFrame(() => setNear(true));
            return () => cancelAnimationFrame(frame);
        }
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setNear(true);
                    observer.disconnect();
                }
            },
            { rootMargin: "100% 0px" },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [near]);

    useEffect(() => {
        const element = elementRef.current;
        if (!near || !autoPlay || !element) return;
        element.play().catch(() => {});
    }, [near, autoPlay, src]);

    const attrs = lazyVideoAttrs(near, src, autoPlay);
    return <video ref={setRefs} {...rest} src={attrs.src} preload={attrs.preload} autoPlay={attrs.autoPlay} />;
}
