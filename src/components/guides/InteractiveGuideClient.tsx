"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export function InteractiveChecklistWidget({
  title,
  items,
}: {
  title: string;
  items: Array<{ id: string; label: string; hint: string }>;
}) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  function toggle(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const pct =
    items.length > 0 ? Math.round((checkedIds.length / items.length) * 100) : 0;

  return (
    <div className="rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-xl font-extrabold text-[#0B1220]">
          {title}
        </h2>
        <span className="rounded-full border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#00754B]">
          {checkedIds.length}/{items.length} Checked ({pct}%)
        </span>
      </div>

      <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#E6EAF2]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#00C07F] to-[#2F6BFF] transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              aria-pressed={isChecked}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                isChecked
                  ? "border-[#00C07F] bg-[#ECFDF5]/55"
                  : "border-[#E6EAF2] bg-white hover:border-[#2F6BFF]"
              }`}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                  isChecked
                    ? "border-[#00C07F] bg-[#00C07F] text-white"
                    : "border-[#CBD5E1] bg-white"
                }`}
              >
                {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
              </span>
              <span>
                <span className="block text-sm font-bold text-[#0B1220]">
                  {item.label}
                </span>
                <span className="mt-0.5 block text-xs leading-relaxed text-[#5B6577]">
                  {item.hint}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BuildCommandSwitcher({
  tabs,
}: {
  tabs: Array<{ framework: string; command: string; outputHint: string }>;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = tabs[activeIdx] ?? tabs[0];

  function copyCmd() {
    if (!current) return;
    navigator.clipboard?.writeText(current.command);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="my-5 overflow-hidden rounded-2xl border border-[#E6EAF2] bg-[#0B1220] text-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <Terminal className="mr-1 h-4 w-4 text-[#00C07F]" />
          {tabs.map((t, idx) => (
            <button
              key={t.framework}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                idx === activeIdx
                  ? "bg-white/15 text-white"
                  : "text-[#94A3B8] hover:text-white"
              }`}
            >
              {t.framework}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copyCmd}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1 text-xs font-semibold text-[#E2E8F0] hover:bg-white/10"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#00C07F]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="p-4 font-mono text-xs sm:text-sm">
        <div className="text-[#00C07F]">$ {current.command}</div>
        <div className="mt-1.5 text-[#94A3B8]">
          Output: <span className="text-[#E2E8F0]">{current.outputHint}</span>
        </div>
      </div>
    </div>
  );
}

export function StickyGuideToc({
  items,
  whatsappHref,
}: {
  items: Array<{ id: string; label: string }>;
  whatsappHref: string;
}) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = Math.max(1, h.scrollHeight - h.clientHeight);
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
      <div className="rounded-[24px] border border-[#E6EAF2] bg-[#F8FAFC] p-5">
        <div className="flex items-center justify-between text-xs font-bold text-[#0B1220]">
          <span>Guide Contents</span>
          <span className="text-[#00754B]">{scrollPct}% read</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E6EAF2]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#00C07F] to-[#2F6BFF] transition-all duration-150"
            style={{ width: `${scrollPct}%` }}
          />
        </div>

        <nav aria-label="Guide table of contents" className="mt-4 space-y-1.5">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#5B6577] transition-colors hover:bg-white hover:text-[#1D56E0]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-5 border-t border-[#E6EAF2] pt-4">
          <p className="text-xs font-bold text-[#0B1220]">
            Want PlayLaunch to ship it for you in 2–3 Days*?
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[#5B6577]">
            Audit + ASO creatives + Org Console publishing + &lt;48h* ownership transfer.
          </p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-xl bg-[#25D366] px-3 py-2.5 text-center text-xs font-bold text-[#0B1220] hover:bg-[#1EC45B]"
          >
            Chat on WhatsApp (+91 87896 01387)
          </a>
        </div>
      </div>
    </aside>
  );
}
