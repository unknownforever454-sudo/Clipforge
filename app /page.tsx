"use client";
import React, { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Dynamically inject Tailwind framework so it works in a single file
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4";
    document.head.appendChild(link);
  }, []);

  const plans = [
    {
      name: "Starter Tier",
      price: "$399",
      description: "Perfect for growing personal brands and solo creators.",
      features: ["8 highly-edited short videos per month", "AI-enhanced captions & styling", "Turnaround within 48 hours", "1 revision per video", "Dedicated Slack channel communication"],
    },
    {
      name: "Pro Growth",
      price: "$699",
      description: "Designed for aggressive brands looking to dominate social algorithms.",
      features: ["Unlimited short video requests", "1 active video in production queue at a time", "Advanced custom B-Roll & SFX integration", "Next-day turnaround time", "Unlimited revisions"],
      isPopular: true,
    },
    {
      name: "Agency Partner",
      price: "$1,299",
      description: "For agencies requiring massive monthly output for multi-clients.",
      features: ["Unlimited short video requests", "3 active videos in production simultaneously", "Whitelabel delivery dashboards", "Priority 12-hour lightning turnaround"],
    },
  ];

  return (
    <div className="bg-slate-950 text-slate-50 min-h-screen antialiased font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">ClipForge</span>
          <a href="#pricing" className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-500 transition-all">See Plans</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-24 pb-20 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl max-w-4xl mx-auto leading-tight">
          Scale Your Brand with <span className="text-indigo-400">Unlimited Short Content</span>
        </h1>
        <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto">
          Drop your raw files into your queue. We return premium, viral TikToks, Reels, and Shorts overnight. One flat subscription.
        </p>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div key={index} className={`relative flex flex-col rounded-3xl p-8 bg-slate-900 border ${plan.isPopular ? "border-indigo-500 shadow-xl shadow-indigo-500/10" : "border-slate-800"}`}>
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="mt-2 text-sm text-slate-400">{plan.description}</p>
              <div className="mt-4 mb-6 text-white text-4xl font-extrabold">{plan.price}<span className="text-sm font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f, i) => (
                  <li key={i} className="text-sm text-slate-300 flex items-center gap-2">✓ {f}</li>
                ))}
              </ul>
              <button className={`w-full rounded-xl py-3 text-center text-sm font-semibold ${plan.isPopular ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-200"}`}>Get Started</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
