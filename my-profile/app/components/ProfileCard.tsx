"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function ProfileCard() {
  const [likes, setLikes] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const savedLikes = localStorage.getItem("profile_likes");
    if (savedLikes) {
      setTimeout(() => {
        setLikes(parseInt(savedLikes, 10));
      }, 0);
    }
  }, []);

  const handleLike = () => {
    const newLikes = likes + 1;
    setLikes(newLikes);
    localStorage.setItem("profile_likes", newLikes.toString());
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("seomin@example.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="relative z-10 w-full max-w-md bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl p-8 shadow-2xl hover:shadow-[0_20px_50px_rgba(165,180,252,0.15)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-500 ease-out transform hover:-translate-y-1 text-center">
      {/* Profile Avatar */}
      <div className="flex flex-col items-center">
        <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden border-4 border-white dark:border-zinc-800 shadow-xl hover:scale-105 transition-transform duration-300">
          <Image
            src="/profile-avatar.png"
            alt="정서민 프로필 이미지"
            fill
            sizes="128px"
            className="object-cover"
            priority
          />
        </div>

        {/* Status Badge */}
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 mb-4 border border-indigo-100 dark:border-indigo-900/30">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
          바이브 코딩 러너
        </span>

        {/* Name & Username */}
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-1.5">
          정서민
        </h1>
        <p className="text-sm font-medium text-zinc-400 dark:text-zinc-500 mb-6">
          @seomin-jeong
        </p>

        {/* Intro Text */}
        <div className="bg-zinc-50/50 dark:bg-zinc-800/30 rounded-2xl p-4 w-full mb-6 border border-zinc-100 dark:border-zinc-800/40">
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed text-sm font-medium">
            &quot;안녕하세요! 바이브 코딩을 배우고 있는 대학생입니다.&quot;
          </p>
        </div>

        {/* Tech/Interest Tags */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {["React", "Next.js", "Tailwind CSS", "바이브 코딩", "대학생"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-semibold rounded-lg bg-zinc-100 text-zinc-600 dark:bg-zinc-800/60 dark:text-zinc-300 border border-zinc-200/40 dark:border-zinc-700/40 hover:bg-indigo-50 hover:text-indigo-600 dark:hover:bg-indigo-950/40 dark:hover:text-indigo-400 transition-colors duration-200 cursor-default"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* CTA & Interaction Buttons */}
        <div className="w-full flex flex-col gap-3">
          <button
            onClick={handleCopyEmail}
            className="relative flex items-center justify-center gap-2 h-12 w-full rounded-2xl bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 font-semibold shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
          >
            {copied ? (
              <>
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>이메일 주소 복사됨!</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>이메일 복사하기</span>
              </>
            )}
          </button>

          {/* Like Counter Button */}
          <button
            onClick={handleLike}
            className="flex items-center justify-center gap-2.5 h-12 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 font-semibold text-zinc-700 dark:text-zinc-300 transition-all duration-200 active:scale-[0.98] group/like"
          >
            <svg 
              className="w-5 h-5 text-rose-500 fill-rose-500 group-hover/like:scale-125 transition-transform duration-200" 
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>응원하기 {likes > 0 && <span className="ml-1 text-sm text-zinc-400 dark:text-zinc-500">({likes})</span>}</span>
          </button>
        </div>
      </div>
    </main>
  );
}
