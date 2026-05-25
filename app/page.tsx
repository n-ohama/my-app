"use client"
import Image from "next/image";
import { ChangeEvent, useState } from "react";
import MediaSwiper, { Media } from "./components/media_swiper";

export default function Home() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            onClick={() => setOpen(true)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>

      {/* MODAL */}
      {open && <Modal onClose={() => setOpen(false)} />}
    </div>
  );
}

function Modal({onClose}: {onClose: () => void;}) {
  const [medium, setMedium] = useState<Media[]>([]);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const ary = [];
    for (const file of Array.from(files)) {
      const media_type = file.type;
      const url = URL.createObjectURL(file);
      ary.push({media_type,url});
    }
    setMedium(ary);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <button
        className="
          fixed right-4 top-4
          flex h-10 w-10 items-center justify-center
          rounded-full bg-white/10
          hover:bg-white/40 hover:text-black
        "
        onClick={onClose}
      >
        ✕
      </button>

      <div className="bg-slate-900/90 h-[400px] flex rounded-xl">
        <div className="w-[480px] bg-gray-700/50 rounded-l-xl flex justify-center items-center">
          {medium.length > 0 ? (
            <MediaSwiper medium={medium} />
          ) : (
            <label className="text-sm bg-blue-700/50 px-4 py-2 rounded-xl">
              ファイルを選択
              <input type="file" multiple accept="video/*,image/*" className="sr-only" onChange={handleChange} />
            </label>
          )}
        </div>
        <div className="w-[320px] relative p-4">
          <button className="absolute right-5 top-3 text-gray-500" onClick={onClose}>
            ✕
          </button>
          <button className="px-2 py-1 bg-purple-600/25 rounded-sm text-sm text-white/70">シェア</button>
          <div className="mt-4 h-1/3">
            <textarea className="bg-gray-700/50 w-full rounded-lg h-full p-2 text-sm" placeholder="キャプション"></textarea>
          </div>
        </div>
      </div>

    </div>
  )
}