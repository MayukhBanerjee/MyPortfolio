"use client";

import { useCallback, useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import type { Project } from "@/data/portfolio";
import { useSite } from "@/components/Providers";

/** Full-screen black detail view. The whole project story, told by the person who built it. */
export default function ProjectOverlay({ project, onClose }: { project: Project; onClose: () => void }) {
  const { lenis } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const closing = useRef(false);

  // Close plays a quick exit (faster than the entrance) and can be triggered at any point, even mid-entrance.
  const requestClose = useCallback(() => {
    const el = ref.current;
    if (closing.current) return;
    closing.current = true;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return onClose();
    gsap.killTweensOf([el, ...el.querySelectorAll(".po-in, .po-name > .mask-line > span")]);
    gsap.to(el, { clipPath: "inset(100% 0 0 0)", duration: 0.35, ease: "power3.in", onComplete: onClose });
  }, [onClose]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    lenis?.stop();
    closeRef.current?.focus();
    const el = ref.current;
    if (el && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.fromTo(el, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 0.55, ease: "expo.out" });
      gsap.from(el.querySelector(".po-name > .mask-line > span"), { yPercent: 108, duration: 0.7, ease: "expo.out", delay: 0.1 });
      gsap.from(el.querySelectorAll(".po-in"), { y: 30, opacity: 0, duration: 0.5, ease: "power3.out", stagger: 0.06, delay: 0.15 });
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && requestClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      opener?.focus();
    };
  }, [lenis, requestClose]);

  const isMox = project.slug === "moxsend";

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      data-lenis-prevent
      className="on-black fixed inset-0 z-[97] overflow-y-auto px-[var(--gutter)] pb-24 pt-4"
    >
      <div className="mono flex h-8 items-center justify-between">
        <span className="text-[var(--mute)]">[ {project.meta} ]</span>
        <button ref={closeRef} onClick={requestClose} className="transition-opacity duration-150 hover:opacity-60">
          [ close ]
        </button>
      </div>

      <h2
        className="po-name display mt-[8vh] whitespace-nowrap"
        style={{
          // long names get a smaller size so they never run off the screen
          fontSize: `min(${Math.min(13, 106 / project.name.length).toFixed(2)}vw, 240px)`,
          fontStretch: project.name.length > 8 ? "100%" : "110%",
        }}
      >
        {/* extra bottom room so descenders (p, y) aren't clipped by the mask */}
        <span className="mask-line" style={{ paddingBottom: "0.16em", marginBottom: "-0.16em" }}>
          <span>{project.name}</span>
        </span>
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="po-in text-[clamp(22px,2.2vw,34px)] leading-[1.15]" style={{ fontWeight: 600 }}>
            {project.headline}
          </p>
          <div className="po-in mt-10">
            {/* teal use #4 — Moxsend's 90%. Other receipts stay paper-white. */}
            <div
              className={`display text-[clamp(56px,7vw,120px)] ${isMox ? "teal" : ""}`}
              style={{ fontStretch: "90%", fontWeight: 800 }}
            >
              {project.receipt.value}
            </div>
            <div className="mono mt-2 text-[var(--mute)]">{project.receipt.label}</div>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="po-in body-copy mb-6 text-[var(--paper)]/85">{project.summary}</p>
          {project.detail.map((p, i) => (
            <p key={i} className="po-in body-copy mb-6 text-[var(--paper)]/85">
              {p}
            </p>
          ))}
          {project.numbers.length > 0 && (
            <ul className="po-in mt-10 border-t border-[var(--line-dark)]">
              {project.numbers.map((n) => (
                <li key={n} className="border-b border-[var(--line-dark)] py-3 text-[15px] leading-snug text-[var(--paper)]/85">
                  {n}
                </li>
              ))}
            </ul>
          )}
          <p className="po-in mono mt-10 normal-case tracking-normal text-[var(--mute)]">{project.stack}</p>
          {project.links.length > 0 && (
            <div className="po-in mono mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {project.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="hover:opacity-60">
                  [ {l.label} → ]
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
      {/* how it works, left to right */}
      <div className="po-in mt-20">
        <p className="mono text-[var(--mute)]">[ how it works ]</p>
        <ol className="mt-5 flex flex-wrap items-stretch gap-y-3">
          {project.flow.map((step, i) => (
            <li key={step} className="flex items-center">
              <span className="border border-[var(--line-dark)] px-4 py-3 text-[14px] leading-snug text-[var(--paper)]/90">
                {step}
              </span>
              {i < project.flow.length - 1 && <span className="mono px-3 text-[var(--mute)]">→</span>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
