import React from "react";
import Link from "next/link";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import { slugify } from "@/lib/content";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

function sanitizeMdxOperators(source: string): string {
  const lines = source.split(/\r?\n/);
  let inFence = false;
  return lines
    .map((line) => {
      if (line.trim().startsWith("```")) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      // Avoid escaping inside inline `code` spans
      return line
        .split(/(`[^`]*`)/g)
        .map((part) => {
          if (part.startsWith("`")) return part;
          return part
            .replace(/<=/g, "≤")
            .replace(/>=/g, "≥")
            .replace(/<(?=\s*\d)/g, "&lt;");
        })
        .join("");
    })
    .join("\n");
}

function injectMidArticleCta(source: string): string {
  const cleanSource = sanitizeMdxOperators(source);
  if (cleanSource.includes("<MidArticleCta")) return cleanSource;

  const lines = cleanSource.split(/\r?\n/);
  let h2Count = 0;
  let inFence = false;
  let insertAt = -1;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim().startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (/^##\s+/.test(lines[i])) {
      h2Count += 1;
      if (h2Count === 3) {
        insertAt = i;
        break;
      }
    }
  }

  if (insertAt === -1 && h2Count >= 2) {
    h2Count = 0;
    inFence = false;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].trim().startsWith("```")) {
        inFence = !inFence;
        continue;
      }
      if (!inFence && /^##\s+/.test(lines[i])) {
        h2Count += 1;
        if (h2Count === 2) {
          insertAt = i;
          break;
        }
      }
    }
  }

  if (insertAt === -1) return `${source}\n\n<MidArticleCta />\n`;
  lines.splice(insertAt, 0, "", "<MidArticleCta />", "");
  return lines.join("\n");
}

function getNodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getNodeText).join("");
  if (React.isValidElement(node)) {
    const props = node.props as { children?: React.ReactNode };
    return getNodeText(props.children);
  }
  return "";
}

export async function MdxArticleRenderer({
  source,
  articleTitle,
}: {
  source: string;
  articleTitle: string;
}) {
  const prepared = injectMidArticleCta(source);
  const idCounts = new Map<string, number>();

  const nextId = (children: React.ReactNode) => {
    const base = slugify(getNodeText(children)) || "section";
    const count = idCounts.get(base) ?? 0;
    idCounts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  const MidArticleCta = () => (
    <aside className="my-8 rounded-[20px] border border-[#BFDBFE] bg-[#F8FAFC] p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-[#1D56E0]">
            PlayLaunch Express Launch
          </p>
          <p className="mt-1 font-heading text-lg font-bold text-[#0B1220]">
            Need help launching your Android app without policy delays?
          </p>
          <p className="mt-1 text-sm text-[#5B6577]">
            Audit, ASO store assets, live publishing (target 2–3 days* after
            audit), and official Play Console ownership transfer typically in
            under 48 hours* once processed by Google.
          </p>
        </div>
        <div className="shrink-0">
          <WhatsAppButton
            label="Chat on WhatsApp"
            message={`Hi PlayLaunch! I read your article on "${articleTitle}" and want to launch my app.`}
            location="subpage"
            size="sm"
          />
        </div>
      </div>
    </aside>
  );

  const Callout = ({
    title,
    children,
  }: {
    title?: string;
    children?: React.ReactNode;
  }) => (
    <div className="my-6 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5]/60 p-5">
      <div className="flex items-start gap-3">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#00754B]" />
        <div className="text-sm leading-relaxed text-[#0B1220]">
          {title && (
            <p className="mb-1 font-heading font-bold text-[#0B1220]">{title}</p>
          )}
          <div>{children}</div>
        </div>
      </div>
    </div>
  );

  const ServiceLinks = () => (
    <div className="my-6 grid gap-3 sm:grid-cols-2">
      {[
        { label: "Pre-Launch App Audit", href: "/app-audit" },
        { label: "Play Store ASO Assets", href: "/aso-assets" },
        { label: "Fast Play Store Publishing", href: "/play-store-publishing" },
        {
          label: "Play Console Ownership Transfer",
          href: "/app-ownership-transfer",
        },
      ].map((srv) => (
        <Link
          key={srv.href}
          href={srv.href}
          className="flex items-center justify-between rounded-2xl border border-[#E6EAF2] bg-white px-4 py-3 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#1D56E0] hover:text-[#1D56E0]"
        >
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[#00754B]" />
            {srv.label}
          </span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      ))}
    </div>
  );

  const components = {
    MidArticleCta,
    Callout,
    ServiceLinks,
    h1: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="mt-10 font-heading text-2xl font-bold tracking-tight text-[#0B1220] sm:text-3xl">
        {children}
      </h2>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2
        id={nextId(children)}
        className="mt-10 scroll-mt-24 border-t border-[#E6EAF2]/80 pt-7 font-heading text-2xl font-bold tracking-tight text-[#0B1220]"
      >
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3
        id={nextId(children)}
        className="mt-7 scroll-mt-24 font-heading text-xl font-bold text-[#0B1220]"
      >
        {children}
      </h3>
    ),
    p: ({ children }: { children?: React.ReactNode }) => (
      <p className="mt-4 text-base leading-[1.75] text-[#293244]">
        {children}
      </p>
    ),
    ul: ({ children }: { children?: React.ReactNode }) => (
      <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-[#293244]">
        {children}
      </ul>
    ),
    ol: ({ children }: { children?: React.ReactNode }) => (
      <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-[#293244]">
        {children}
      </ol>
    ),
    li: ({ children }: { children?: React.ReactNode }) => (
      <li className="pl-1">{children}</li>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="my-6 rounded-r-2xl border-l-4 border-[#1D56E0] bg-[#F8FAFC] py-3 pr-5 pl-5 text-sm italic leading-relaxed text-[#5B6577]">
        {children}
      </blockquote>
    ),
    a: ({
      href,
      children,
    }: {
      href?: string;
      children?: React.ReactNode;
    }) => {
      const targetHref = href ?? "#";
      const isInternal = targetHref.startsWith("/") || targetHref.startsWith("#");
      if (isInternal) {
        return (
          <Link
            href={targetHref}
            className="font-semibold text-[#1D56E0] underline decoration-[#1D56E0]/30 underline-offset-4 hover:decoration-[#1D56E0]"
          >
            {children}
          </Link>
        );
      }
      return (
        <a
          href={targetHref}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1D56E0] underline decoration-[#1D56E0]/30 underline-offset-4 hover:decoration-[#1D56E0]"
        >
          {children}
        </a>
      );
    },
    code: ({ children }: { children?: React.ReactNode }) => (
      <code className="rounded-md border border-[#E6EAF2] bg-[#F8FAFC] px-1.5 py-0.5 font-mono text-[0.875em] text-[#0B1220]">
        {children}
      </code>
    ),
    pre: ({ children }: { children?: React.ReactNode }) => (
      <pre className="my-6 overflow-x-auto rounded-2xl border border-[#E6EAF2] bg-[#0B1220] p-4 font-mono text-sm leading-relaxed text-[#F8FAFC] [&>code]:border-none [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-[#F8FAFC]">
        {children}
      </pre>
    ),
    table: ({ children }: { children?: React.ReactNode }) => (
      <div className="my-6 overflow-x-auto rounded-2xl border border-[#E6EAF2]">
        <table className="w-full border-collapse text-left text-sm">
          {children}
        </table>
      </div>
    ),
    thead: ({ children }: { children?: React.ReactNode }) => (
      <thead className="border-b border-[#E6EAF2] bg-[#F8FAFC] text-[#0B1220]">
        {children}
      </thead>
    ),
    th: ({ children }: { children?: React.ReactNode }) => (
      <th className="px-4 py-3 font-semibold">{children}</th>
    ),
    td: ({ children }: { children?: React.ReactNode }) => (
      <td className="border-t border-[#E6EAF2] px-4 py-3 text-[#293244]">
        {children}
      </td>
    ),
    img: ({ src, alt }: { src?: string; alt?: string }) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src ?? ""}
        alt={alt ?? articleTitle}
        loading="lazy"
        className="my-6 w-full rounded-2xl border border-[#E6EAF2] object-cover"
      />
    ),
  };

  const { default: MdxContent } = await evaluate(prepared, {
    ...runtime,
    remarkPlugins: [remarkGfm],
  });

  return (
    <div className="mdx-body">
      <MdxContent components={components} />
    </div>
  );
}
