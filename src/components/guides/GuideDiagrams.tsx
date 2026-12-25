export function GuideSchematicDiagram({
  type,
}: {
  type: "personal-vs-org" | "store-listing-specs" | "closed-test-flow";
}) {
  if (type === "personal-vs-org") {
    return (
      <svg
        viewBox="0 0 880 310"
        className="h-auto w-full rounded-xl bg-[#F8FAFC]"
        role="img"
        aria-label="Personal Play Console 14-day closed testing path compared against Organization Play Console direct publishing"
      >
        <rect x="0" y="0" width="880" height="310" rx="16" fill="#F8FAFC" />
        {/* Personal Track */}
        <rect x="24" y="24" width="832" height="122" rx="16" fill="#FFFFFF" stroke="#E6EAF2" strokeWidth="1.5" />
        <rect x="40" y="40" width="176" height="26" rx="13" fill="#FEF3C7" />
        <text x="54" y="57" fill="#92400E" fontSize="11" fontWeight="700" fontFamily="sans-serif">
          PERSONAL (AFTER NOV 2023)
        </text>
        <text x="230" y="57" fill="#5B6577" fontSize="12" fontWeight="600" fontFamily="sans-serif">
          Realistic Launch Time: 18–30+ Days
        </text>

        <rect x="40" y="80" width="145" height="48" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="112" y="101" textAnchor="middle" fill="#0B1220" fontSize="11" fontWeight="700" fontFamily="sans-serif">1. $25 + ID</text>
        <text x="112" y="117" textAnchor="middle" fill="#5B6577" fontSize="10" fontFamily="sans-serif">Personal KYC + OTP</text>

        <path d="M192 104 L222 104" stroke="#94A3B8" strokeWidth="2" />
        <polygon points="222,99 230,104 222,109" fill="#94A3B8" />

        <rect x="234" y="80" width="195" height="48" rx="10" fill="#FFFBEB" stroke="#F59E0B" />
        <text x="331" y="101" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700" fontFamily="sans-serif">2. 12 Testers × 14 Days</text>
        <text x="331" y="117" textAnchor="middle" fill="#B45309" fontSize="10" fontFamily="sans-serif">Continuous closed opt-ins</text>

        <path d="M435 104 L465 104" stroke="#94A3B8" strokeWidth="2" />
        <polygon points="465,99 473,104 465,109" fill="#94A3B8" />

        <rect x="477" y="80" width="175" height="48" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="564" y="101" textAnchor="middle" fill="#0B1220" fontSize="11" fontWeight="700" fontFamily="sans-serif">3. Apply Production</text>
        <text x="564" y="117" textAnchor="middle" fill="#5B6577" fontSize="10" fontFamily="sans-serif">Form QA + 1–7d review</text>

        <path d="M658 104 L688 104" stroke="#94A3B8" strokeWidth="2" />
        <polygon points="688,99 696,104 688,109" fill="#94A3B8" />

        <rect x="700" y="80" width="140" height="48" rx="10" fill="#ECFDF5" stroke="#00C07F" />
        <text x="770" y="101" textAnchor="middle" fill="#00754B" fontSize="11" fontWeight="700" fontFamily="sans-serif">4. Public Live</text>
        <text x="770" y="117" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="sans-serif">Play Store release</text>

        {/* Organization Track */}
        <rect x="24" y="164" width="832" height="122" rx="16" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
        <rect x="40" y="180" width="192" height="26" rx="13" fill="#ECFDF5" />
        <text x="136" y="197" textAnchor="middle" fill="#00754B" fontSize="11" fontWeight="700" fontFamily="sans-serif">
          ORGANIZATION CONSOLE PATH
        </text>
        <text x="248" y="197" fill="#00754B" fontSize="12" fontWeight="700" fontFamily="sans-serif">
          No 12-Tester Loop · PlayLaunch Launches in 2–3 Days* + &lt;48h* Transfer
        </text>

        <rect x="40" y="220" width="185" height="48" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
        <text x="132" y="241" textAnchor="middle" fill="#0B1220" fontSize="11" fontWeight="700" fontFamily="sans-serif">1. Verified Business</text>
        <text x="132" y="257" textAnchor="middle" fill="#5B6577" fontSize="10" fontFamily="sans-serif">D-U-N-S or Established Org</text>

        <path d="M232 244 L274 244" stroke="#00C07F" strokeWidth="2.5" />
        <polygon points="274,239 283,244 274,249" fill="#00C07F" />

        <rect x="288" y="220" width="230" height="48" rx="10" fill="#EFF6FF" stroke="#2F6BFF" />
        <text x="403" y="241" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="700" fontFamily="sans-serif">2. Audit + ASO + Production Submit</text>
        <text x="403" y="257" textAnchor="middle" fill="#1E40AF" fontSize="10" fontFamily="sans-serif">Direct release (no 14-day queue)</text>

        <path d="M525 244 L567 244" stroke="#00C07F" strokeWidth="2.5" />
        <polygon points="567,239 576,244 567,249" fill="#00C07F" />

        <rect x="580" y="220" width="260" height="48" rx="10" fill="#ECFDF5" stroke="#00C07F" strokeWidth="1.5" />
        <text x="710" y="241" textAnchor="middle" fill="#00754B" fontSize="11" fontWeight="700" fontFamily="sans-serif">3. Live 2–3 Days* -&gt; Transfer &lt;48h*</text>
        <text x="710" y="257" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="sans-serif">100% ownership in your Play Console</text>
      </svg>
    );
  }

  if (type === "store-listing-specs") {
    return (
      <svg
        viewBox="0 0 880 320"
        className="h-auto w-full rounded-xl bg-[#F8FAFC]"
        role="img"
        aria-label="Play Store graphic dimensions for App Icon 512x512, Feature Graphic 1024x500, and Phone Screenshots 1080x1920"
      >
        <rect x="0" y="0" width="880" height="320" rx="16" fill="#F8FAFC" />
        {/* Icon */}
        <rect x="28" y="28" width="200" height="264" rx="18" fill="#FFFFFF" stroke="#E6EAF2" strokeWidth="1.5" />
        <rect x="74" y="64" width="108" height="108" rx="26" fill="#ECFDF5" stroke="#00C07F" strokeWidth="2" />
        <polygon points="114,96 154,118 114,140" fill="#2F6BFF" />
        <text x="128" y="206" textAnchor="middle" fill="#0B1220" fontSize="14" fontWeight="800" fontFamily="sans-serif">App Icon</text>
        <text x="128" y="228" textAnchor="middle" fill="#00754B" fontSize="12" fontWeight="700" fontFamily="sans-serif">512 × 512 px</text>
        <text x="128" y="250" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">32-bit PNG · Max 1 MB</text>

        {/* Feature Graphic */}
        <rect x="248" y="28" width="330" height="264" rx="18" fill="#FFFFFF" stroke="#E6EAF2" strokeWidth="1.5" />
        <rect x="278" y="64" width="270" height="132" rx="14" fill="#EFF6FF" stroke="#2F6BFF" strokeWidth="2" />
        <text x="413" y="122" textAnchor="middle" fill="#1D4ED8" fontSize="16" fontWeight="800" fontFamily="sans-serif">1024 × 500 px</text>
        <text x="413" y="144" textAnchor="middle" fill="#1E40AF" fontSize="11" fontFamily="sans-serif">Landscape Hero Graphic</text>
        <text x="413" y="226" textAnchor="middle" fill="#0B1220" fontSize="14" fontWeight="800" fontFamily="sans-serif">Feature Graphic</text>
        <text x="413" y="250" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">JPEG or 24-bit PNG (No transparency)</text>

        {/* Screenshots */}
        <rect x="598" y="28" width="254" height="264" rx="18" fill="#FFFFFF" stroke="#E6EAF2" strokeWidth="1.5" />
        <rect x="642" y="54" width="76" height="138" rx="12" fill="#ECFDF5" stroke="#00C07F" strokeWidth="2" />
        <rect x="732" y="54" width="76" height="138" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="680" y="126" textAnchor="middle" fill="#00754B" fontSize="11" fontWeight="800" fontFamily="sans-serif">9:16</text>
        <text x="770" y="126" textAnchor="middle" fill="#5B6577" fontSize="11" fontWeight="700" fontFamily="sans-serif">Screen 2</text>
        <text x="725" y="222" textAnchor="middle" fill="#0B1220" fontSize="14" fontWeight="800" fontFamily="sans-serif">2–8 Screenshots</text>
        <text x="725" y="244" textAnchor="middle" fill="#00754B" fontSize="12" fontWeight="700" fontFamily="sans-serif">1080 × 1920 px Ideal</text>
        <text x="725" y="264" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">Show core value in Slots 1–3</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 880 240"
      className="h-auto w-full rounded-xl bg-[#F8FAFC]"
      role="img"
      aria-label="Google Play 12 opted-in closed testers over 14 days workflow"
    >
      <rect x="0" y="0" width="880" height="240" rx="16" fill="#F8FAFC" />
      <rect x="28" y="34" width="180" height="172" rx="16" fill="#FFFFFF" stroke="#E6EAF2" strokeWidth="1.5" />
      <text x="118" y="74" textAnchor="middle" fill="#1D56E0" fontSize="11" fontWeight="800" fontFamily="sans-serif">STEP A</text>
      <text x="118" y="102" textAnchor="middle" fill="#0B1220" fontSize="14" fontWeight="800" fontFamily="sans-serif">Create Closed Track</text>
      <text x="118" y="128" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">Add 16–20 Gmail IDs</text>
      <text x="118" y="146" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">(Wait 1–4d initial review)</text>

      <path d="M216 120 L246 120" stroke="#00C07F" strokeWidth="2.5" />
      <polygon points="246,115 255,120 246,125" fill="#00C07F" />

      <rect x="258" y="34" width="190" height="172" rx="16" fill="#FFFFFF" stroke="#00C07F" strokeWidth="1.5" />
      <text x="353" y="74" textAnchor="middle" fill="#00754B" fontSize="11" fontWeight="800" fontFamily="sans-serif">STEP B · CLOCK STARTS</text>
      <text x="353" y="102" textAnchor="middle" fill="#0B1220" fontSize="14" fontWeight="800" fontFamily="sans-serif">12+ Real Opt-Ins</text>
      <text x="353" y="128" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">Testers tap &apos;Become a tester&apos;</text>
      <text x="353" y="146" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">&amp; install via Play link</text>

      <path d="M456 120 L486 120" stroke="#00C07F" strokeWidth="2.5" />
      <polygon points="486,115 495,120 486,125" fill="#00C07F" />

      <rect x="498" y="34" width="180" height="172" rx="16" fill="#FFFFFF" stroke="#E6EAF2" strokeWidth="1.5" />
      <text x="588" y="74" textAnchor="middle" fill="#1D56E0" fontSize="11" fontWeight="800" fontFamily="sans-serif">STEP C · DAYS 1–14</text>
      <text x="588" y="102" textAnchor="middle" fill="#0B1220" fontSize="14" fontWeight="800" fontFamily="sans-serif">Stay Opted-In + Update</text>
      <text x="588" y="128" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">Open across multiple days</text>
      <text x="588" y="146" textAnchor="middle" fill="#5B6577" fontSize="11" fontFamily="sans-serif">Ship 1 patch release v1.0.1</text>

      <path d="M686 120 L716 120" stroke="#2F6BFF" strokeWidth="2.5" />
      <polygon points="716,115 725,120 716,125" fill="#2F6BFF" />

      <rect x="728" y="34" width="126" height="172" rx="16" fill="#ECFDF5" stroke="#00C07F" strokeWidth="1.5" />
      <text x="791" y="74" textAnchor="middle" fill="#00754B" fontSize="11" fontWeight="800" fontFamily="sans-serif">DAY 15+</text>
      <text x="791" y="102" textAnchor="middle" fill="#0B1220" fontSize="13" fontWeight="800" fontFamily="sans-serif">Production</text>
      <text x="791" y="120" textAnchor="middle" fill="#0B1220" fontSize="13" fontWeight="800" fontFamily="sans-serif">Access</text>
      <text x="791" y="148" textAnchor="middle" fill="#047857" fontSize="10" fontFamily="sans-serif">Form + Final Review</text>
    </svg>
  );
}
