"use client";

import { MessageCircle, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/config/site";
import { trackWhatsAppClick, type WhatsAppLocation } from "@/lib/analytics";
import { MagneticWrapper } from "@/components/ui/MotionPrimitives";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  location: WhatsAppLocation;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "outline" | "dark";
  magnetic?: boolean;
  showArrow?: boolean;
  className?: string;
}

export function WhatsAppButton({
  label = "Book on WhatsApp",
  message,
  location,
  size = "md",
  variant = "primary",
  magnetic = false,
  showArrow = true,
  className = "",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const sizeClasses =
    size === "sm"
      ? "px-4 py-2 text-sm rounded-xl gap-2"
      : size === "lg"
        ? "px-7 py-4 text-base rounded-2xl gap-2.5"
        : "px-5 py-3 text-sm sm:text-base rounded-2xl gap-2";

  const variantClasses =
    variant === "primary"
      ? "bg-[#25D366] text-[#0B1220] hover:bg-[#1EC45B] shadow-[0_6px_20px_-6px_rgba(37,211,102,0.55)] font-semibold"
      : variant === "dark"
        ? "bg-[#0B1220] text-white hover:bg-[#162038] shadow-md font-semibold"
        : "bg-white text-[#0B1220] border border-[#E6EAF2] hover:border-[#25D366] hover:bg-[#F8FAFC] font-semibold";

  const buttonNode = (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(location, label)}
      className={`btn-shine inline-flex max-w-full items-center justify-center text-center sm:whitespace-nowrap transition-[transform,background-color,border-color,box-shadow] duration-200 active:scale-[0.98] ${sizeClasses} ${variantClasses} ${className}`}
    >
      <MessageCircle
        className={size === "sm" ? "h-4 w-4 shrink-0" : "h-5 w-5 shrink-0"}
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>{label}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 opacity-80"
          strokeWidth={2}
          aria-hidden="true"
        />
      )}
    </a>
  );

  if (magnetic) {
    return <MagneticWrapper>{buttonNode}</MagneticWrapper>;
  }

  return buttonNode;
}
