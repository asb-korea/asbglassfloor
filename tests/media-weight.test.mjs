import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { lazyVideoAttrs } from "../src/lib/lazyVideo.ts";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const bytes = (path) => readFileSync(new URL(`../${path}`, import.meta.url));

test("a video further down the page loads nothing until the visitor comes near it", () => {
    assert.deepEqual(lazyVideoAttrs(false, "/a.mp4", true), { src: undefined, preload: "none", autoPlay: false });
});

test("once the visitor is near, the video gets its file and plays as before", () => {
    assert.deepEqual(lazyVideoAttrs(true, "/a.mp4", true), { src: "/a.mp4", preload: "auto", autoPlay: true });
    assert.deepEqual(lazyVideoAttrs(true, "/a.mp4", false), { src: "/a.mp4", preload: "auto", autoPlay: false });
});

test("the lazy video starts loading one screen before it comes into view", () => {
    const src = read("src/components/LazyVideo.tsx");
    assert.match(src, /IntersectionObserver/);
    assert.match(src, /rootMargin:\s*"100% 0px"/);
    assert.match(src, /lazyVideoAttrs\(/);
});

test("home LumiFlex video and technology page videos wait until the visitor scrolls near", () => {
    for (const file of ["src/components/LumiFlexInfo.tsx", "src/components/technology/TechProjects.tsx"]) {
        const src = read(file);
        assert.match(src, /<LazyVideo/, `${file} should use LazyVideo`);
        assert.doesNotMatch(src, /<video/, `${file} should not load a video straight away`);
    }
});

test("videos at the top of a page still start straight away", () => {
    assert.match(read("src/components/Hero.tsx"), /<video[\s\S]*?autoPlay[\s\S]*?src="\/main-video-revC\.mp4"/);
});

test("the handball icon (shown at 20-24 px) is a small file", () => {
    const png = bytes("public/handball.png");
    assert.equal(png.subarray(1, 4).toString("latin1"), "PNG");
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    assert.ok(width <= 128 && height <= 128, `handball.png is ${width}x${height}`);
    assert.ok(statSync(new URL("../public/handball.png", import.meta.url)).size <= 30 * 1024);
});

test("browsers asking for /favicon.ico get the site icon instead of a 404", () => {
    const ico = bytes("public/favicon.ico");
    assert.deepEqual([...ico.subarray(0, 4)], [0, 0, 1, 0]);
    assert.ok(ico.readUInt16LE(4) >= 2, "icon should hold at least 2 sizes");
});
