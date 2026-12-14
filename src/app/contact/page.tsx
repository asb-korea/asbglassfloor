"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ContactMultiSports from "@/components/ContactMultiSports";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        salutation: "",
        name: "",
        email: "",
        company: "",
        jobTitle: "",
        phone: "",
        country: "Germany",
        inquiryType: "구매",
        productInterest: "ASB 스마트코트",
        message: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");
    // 개인정보 수집·이용 안내 펼치기 (내용은 /privacy 와 같이 고칩니다)
    const [showPrivacy, setShowPrivacy] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submission started");

        setStatus("loading");
        setErrorMessage("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus("success");
                setFormData({
                    salutation: "",
                    name: "",
                    email: "",
                    company: "",
                    jobTitle: "",
                    phone: "",
                    country: "Germany",
                    inquiryType: "Sales",
                    productInterest: "ASB GlassFloor",
                    message: ""
                });
            } else {
                setStatus("error");
                setErrorMessage(data.error || "문의 전송에 실패했습니다. 잠시 후 다시 시도하시거나 전화(031-717-1180) 또는 이메일(globe@globecorp.co.kr)로 연락해 주세요.");
            }
        } catch (error) {
            console.error("Submission error:", error);
            setStatus("error");
            setErrorMessage("문의 전송에 실패했습니다. 잠시 후 다시 시도하시거나 전화(031-717-1180) 또는 이메일(globe@globecorp.co.kr)로 연락해 주세요.");
        }
    };

    return (
        <main className="min-h-screen bg-black text-white flex flex-col pt-0 lg:flex-row lg:h-screen overflow-hidden">

            {/* Mobile Visual Header (Only visible on Mobile) */}
            <div className="lg:hidden w-full h-64 relative overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-gray-900">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                    >
                        <source src={encodeURI("/IGNITE THE COURT The Future of Sports Venues with ASB GlassFloor.mp4")} type="video/mp4" />
                    </video>
                </div>
            </div>

            {/* LEFT SIDE: Input Form (Scrollable) */}
            <div className="w-full lg:w-[45%] flex flex-col h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:none] relative z-10">
                <div className="px-6 md:px-12 py-12 lg:pt-40 lg:pb-24 max-w-2xl mx-auto w-full">

                    {/* Header */}
                    <div className="mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                            프로젝트 문의
                        </h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Name */}
                        <div className="group">
                            <label htmlFor="name" className="block text-xs uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-white transition-colors">이름 *</label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-[#1A1A1A]/40 border-b border-gray-700 text-white px-2 py-3 focus:outline-none focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-t-sm"
                            />
                        </div>

                        {/* Company & Job Title */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="group">
                                <label htmlFor="company" className="block text-xs uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-white transition-colors">회사 / 기관명 *</label>
                                <input
                                    id="company"
                                    type="text"
                                    name="company"
                                    required
                                    value={formData.company}
                                    onChange={handleChange}
                                    className="w-full bg-[#1A1A1A]/40 border-b border-gray-700 text-white px-2 py-3 focus:outline-none focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-t-sm"
                                />
                            </div>
                            <div className="group">
                                <label htmlFor="jobTitle" className="block text-xs uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-white transition-colors">직책</label>
                                <input
                                    id="jobTitle"
                                    type="text"
                                    name="jobTitle"
                                    value={formData.jobTitle}
                                    onChange={handleChange}
                                    className="w-full bg-[#1A1A1A]/40 border-b border-gray-700 text-white px-2 py-3 focus:outline-none focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-t-sm"
                                />
                            </div>
                        </div>


                        {/* Email & Phone */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="group">
                                <label htmlFor="email" className="block text-xs uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-white transition-colors">이메일 *</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full bg-[#1A1A1A]/40 border-b border-gray-700 text-white px-2 py-3 focus:outline-none focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-t-sm"
                                />
                            </div>
                            <div className="group">
                                <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-white transition-colors">전화번호 *</label>
                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full bg-[#1A1A1A]/40 border-b border-gray-700 text-white px-2 py-3 focus:outline-none focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-t-sm"
                                />
                            </div>
                        </div>


                        {/* Dropdowns */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="group">
                                <label htmlFor="inquiryType" className="block text-xs uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-white transition-colors">문의 종류 *</label>
                                <select
                                    id="inquiryType"
                                    name="inquiryType"
                                    value={formData.inquiryType}
                                    onChange={handleChange}
                                    className="w-full bg-[#1A1A1A]/40 border-b border-gray-700 text-white px-2 py-3 focus:outline-none focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-t-sm appearance-none"
                                >
                                    <option value="구매">구매</option>
                                    <option value="기술">기술</option>
                                    <option value="파트너십">파트너십</option>
                                    <option value="기타">기타</option>
                                </select>
                            </div>
                            <div className="group">
                                <label htmlFor="productInterest" className="block text-xs uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-white transition-colors">시스템 *</label>
                                <select
                                    id="productInterest"
                                    name="productInterest"
                                    value={formData.productInterest}
                                    onChange={handleChange}
                                    className="w-full bg-[#1A1A1A]/40 border-b border-gray-700 text-white px-2 py-3 focus:outline-none focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-t-sm appearance-none"
                                >
                                    <option value="ASB 스마트코트">ASB 스마트코트</option>
                                    <option value="ASB 풀LED 스마트코트">ASB 풀LED 스마트코트</option>
                                    <option value="ASB 스페셜프로젝트">ASB 스페셜프로젝트</option>
                                    <option value="기타">기타</option>
                                </select>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="group">
                            <label htmlFor="message" className="block text-xs uppercase tracking-wider text-gray-400 mb-2 group-focus-within:text-white transition-colors">내용 *</label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={4}
                                placeholder="프로젝트 규모, 일정 등..."
                                value={formData.message}
                                onChange={handleChange}
                                className="w-full bg-[#1A1A1A]/40 border-b border-gray-700 text-white px-2 py-3 focus:outline-none focus:border-white focus:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-t-sm"
                            ></textarea>
                        </div>

                        {/* Privacy Checkbox */}
                        <div>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                <input type="checkbox" id="privacy" required className="accent-white w-4 h-4" />
                                <label htmlFor="privacy" className="text-sm text-gray-400">
                                    [필수] 개인정보 수집 및 이용에 동의합니다.
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setShowPrivacy((open) => !open)}
                                    aria-expanded={showPrivacy}
                                    aria-controls="privacy-details"
                                    className="text-xs text-gray-500 underline underline-offset-4 transition-colors hover:text-white"
                                >
                                    {showPrivacy ? "닫기" : "내용 보기"}
                                </button>
                            </div>
                            {showPrivacy && (
                                <div id="privacy-details" className="mt-4 ml-7 space-y-3 break-keep text-[13px] leading-relaxed text-gray-400">
                                    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                                        <dt className="font-semibold text-gray-300">수집 목적</dt>
                                        <dd>문의 답변과 상담</dd>
                                        <dt className="font-semibold text-gray-300">필수 항목</dt>
                                        <dd>이름, 회사·기관명, 이메일, 전화번호, 문의 종류, 시스템, 내용</dd>
                                        <dt className="font-semibold text-gray-300">선택 항목</dt>
                                        <dd>직책</dd>
                                        <dt className="font-semibold text-gray-300">보유 기간</dt>
                                        <dd>문의일로부터 1년</dd>
                                    </dl>
                                    <p>
                                        동의하지 않으실 수 있으며, 이 경우 양식으로는 문의를 보낼 수 없습니다. 전화(031-717-1180)나
                                        이메일(globe@globecorp.co.kr)로 문의해 주세요.{" "}
                                        <Link href="/privacy" className="whitespace-nowrap text-white underline underline-offset-4">
                                            개인정보처리방침 보기
                                        </Link>
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div className="flex flex-col gap-4">
                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className={`w-full font-bold py-5 rounded-sm transition-all duration-300 uppercase tracking-widest hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] ${status === "loading"
                                    ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                                    : "bg-white hover:bg-gray-200 text-black"
                                    }`}
                            >
                                {status === "loading" ? "제출 중..." : "제출"}
                            </button>

                            {/* Status Messages */}
                            {status === "success" && (
                                <div className="p-4 bg-green-900/50 border border-green-500 text-green-200 rounded-sm text-center">
                                    Thank you! Your request has been submitted successfully.
                                </div>
                            )}

                            {status === "error" && (
                                <div className="p-4 bg-red-900/50 border border-red-500 text-red-200 rounded-sm text-center">
                                    {errorMessage}
                                </div>
                            )}
                        </div>



                    </form>
                </div>
            </div>

            {/* RIGHT SIDE: Visual Showcase (Fixed/Hidden on Mobile) */}
            <div className="hidden lg:block w-[55%] h-full relative overflow-hidden bg-black">
                <ContactMultiSports />
            </div>

        </main>
    );
}
