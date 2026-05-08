import React from "react";

const pillars = [
  "Jobs & Income",
  "Inflation & Economy",
  "Relationships",
  "Discipline & Character",
  "Society & Mindset",
  "Practical Education",
];

export default function MaslaYehHaiDesignSystemPreview() {
  return (
    <main className="min-h-screen bg-[#F4EDE3] text-[#111111]">
      <section className="rounded-b-[2rem] bg-[#111111] px-6 py-16 text-[#F4EDE3] md:px-16 md:py-24">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#C96A1A]">
          Sach. Soch. Samjh.
        </p>
        <h1 className="mt-5 max-w-4xl text-6xl font-black leading-[0.9] tracking-[-0.05em] md:text-8xl">
          Masla Yeh Hai
        </h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[#F4EDE3]/85">
          Pakistan-first digital media + education company for practical life intelligence,
          civic reform, and research-backed guidance.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {["Media", "Education", "Research", "Community"].map((x) => (
            <span key={x} className="rounded-full border border-[#F4EDE3]/25 px-4 py-2 text-sm">
              {x}
            </span>
          ))}
        </div>
      </section>

      <section className="grid gap-5 p-6 md:grid-cols-3 md:p-16">
        <article className="rounded-3xl border border-[#6B4423]/20 bg-white/60 p-7 shadow-xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#C96A1A]">Dual Voice Headline</p>
          <h2 className="mt-4 text-4xl font-black tracking-tight">Degree Hai, Direction Nahi</h2>
          <p className="mt-2 text-[#3A3F45]">We have degrees, but no direction.</p>
          <button className="mt-7 rounded-full bg-[#2F6B4F] px-5 py-3 font-extrabold text-white">
            Start Learning
          </button>
        </article>

        <article className="rounded-3xl border border-[#6B4423]/20 bg-white/60 p-7 shadow-xl md:col-span-2">
          <p className="text-sm font-bold uppercase tracking-widest text-[#6B4423]">Content Pillars</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar} className="rounded-2xl bg-[#F4EDE3] p-4 font-bold">
                {pillar}
              </div>
            ))}
          </div>
        </article>
      </section>
    </main>
  );
}
