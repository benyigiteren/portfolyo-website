import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { AtmosFx } from "atmos-fx/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import type { IconType } from "react-icons";
import {
  FaDiscord,
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { CloudShader } from "@/components/ui/cloud-shader";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { cn } from "@/lib/utils";

type LinkItem = {
  id: string;
  title: string;
  subtitle?: string;
  href?: string;
  icon: IconType;
  external?: boolean;
  primary?: boolean;
  /** Doluysa kart link yerine kullanıcı adını panoya kopyalar. */
  copyValue?: string;
};

const LINKS: LinkItem[] = [
  {
    id: "instagram",
    title: "Instagram",
    subtitle: "@benyigiteren",
    href: "https://instagram.com/benyigiteren",
    icon: FaInstagram,
    external: true,
  },
  {
    id: "youtube",
    title: "YouTube",
    subtitle: "@benyigiteren",
    href: "https://youtube.com/@benyigiteren",
    icon: FaYoutube,
    external: true,
  },
  {
    id: "x",
    title: "X",
    subtitle: "@benyigiteren",
    href: "https://x.com/benyigiteren",
    icon: FaXTwitter,
    external: true,
  },
  {
    id: "discord",
    title: "Discord",
    subtitle: "@benyigiteren",
    icon: FaDiscord,
    copyValue: "benyigiteren",
  },
  {
    id: "github",
    title: "GitHub",
    subtitle: "@benyigiteren",
    href: "https://github.com/benyigiteren",
    icon: FaGithub,
    external: true,
  },
  {
    id: "mail",
    title: "E-posta",
    subtitle: "merhaba@yigiteren.org",
    href: "mailto:merhaba@yigiteren.org",
    icon: FaEnvelope,
    primary: true,
  },
];

const CARD_CLASS =
  "group relative block w-full cursor-pointer rounded-[26px] text-left text-inherit outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff5462]";

// Açıklama metnini buraya yaz; boş bıraktığın sürece görünmez.
const DESCRIPTION = "";

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // HTTP üzerinden (LAN) clipboard API kapalı olabilir; aşağıdaki yedeğe düş.
    }
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.left = "0";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.focus();
  area.select();
  area.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

function CardSurface({
  item,
  copied,
}: {
  item: LinkItem;
  copied?: boolean;
}) {
  const Icon = item.icon;
  const primary = item.primary;
  const isCopy = Boolean(item.copyValue);

  const rightIcon = isCopy ? (
    copied ? (
      <Check className="size-[0.95rem]" aria-hidden />
    ) : (
      <Copy className="size-[0.9rem]" aria-hidden />
    )
  ) : (
    <ArrowUpRight
      className="size-[0.95rem] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden
    />
  );

  return (
    <>
      <LiquidGlass
        radius={26}
        bevelDepth={20}
        scale={40}
        aberration={4}
        frost={0.45}
        tint={0.04}
        className={cn(
          "link-card w-full",
          primary
            ? "bg-[#0a0203]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.24),inset_0_0_0_1px_rgba(255,128,134,0.22),inset_0_0_38px_rgba(200,30,42,0.22),0_24px_48px_-20px_rgba(0,0,0,0.9)]"
            : "bg-[#050102]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_0_0_1px_rgba(255,255,255,0.08),0_24px_48px_-20px_rgba(0,0,0,0.9)]",
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] rounded-[26px] bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0)_38%,rgba(255,255,255,0.03)_70%,rgba(255,140,146,0.12))]"
        />

        <div className="link-card-inner relative z-[2] flex items-center gap-3.5 px-4 py-3.5 sm:px-5">
          <span
            className={cn(
              "link-card-icon flex size-11 shrink-0 items-center justify-center rounded-[15px] border text-[#f8f0ee] transition-all duration-300 group-hover:scale-[1.04]",
              primary
                ? "border-white/20 bg-gradient-to-br from-[#d5313c] to-[#6c0c15] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_22px_-4px_rgba(213,49,60,0.55)]"
                : "border-white/10 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_18px_-8px_rgba(0,0,0,0.7)] group-hover:border-white/20 group-hover:bg-gradient-to-br group-hover:from-[#d5313c] group-hover:to-[#6c0c15]",
            )}
          >
            <Icon className="size-[1.2rem]" aria-hidden />
          </span>

          <span className="flex min-w-0 flex-col text-left">
            <span className="link-card-title text-[1.02rem] font-semibold leading-tight tracking-[-0.012em] text-[#f4ecea]">
              {item.title}
            </span>
            {item.subtitle ? (
              <span
                className={cn(
                  "link-card-handle truncate text-[0.8rem] leading-snug",
                  copied ? "text-[#ffe1de]" : "text-[#f5dedd]/80",
                )}
              >
                {copied ? "Kullanıcı adı kopyalandı" : item.subtitle}
              </span>
            ) : null}
          </span>

          <span
            className={cn(
              "ml-auto flex size-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
              primary
                ? "border-[#ff8a90]/40 bg-[#c9242f]/20 text-[#ffe9e8]"
                : "border-white/10 bg-white/[0.04] text-[#f5dedd]/65 group-hover:border-[#ff8a90]/45 group-hover:bg-[#c9242f]/20 group-hover:text-white",
              copied && "border-[#ff8a90]/50 bg-[#c9242f]/25 text-white",
            )}
          >
            {rightIcon}
          </span>
        </div>

        {item.external ? (
          <span className="sr-only"> — yeni sekmede açılır</span>
        ) : null}
      </LiquidGlass>

      <GlowingEffect
        disabled={false}
        proximity={90}
        inactiveZone={0}
        spread={30}
        borderWidth={1.5}
        variant="white"
        className="rounded-[26px]"
      />
    </>
  );
}

function LinkCard({ item }: { item: LinkItem }) {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const motionProps = {
    className: CARD_CLASS,
    "data-atmos-collision": "",
    whileHover: reduceMotion ? undefined : { y: -3, scale: 1.01 },
    whileTap: reduceMotion ? undefined : { scale: 0.994 },
    transition: { type: "spring" as const, stiffness: 320, damping: 24 },
  };

  if (item.copyValue) {
    return (
      <motion.button
        {...motionProps}
        type="button"
        aria-label={`Discord kullanıcı adını kopyala: ${item.copyValue}`}
        onClick={async () => {
          const ok = await copyText(item.copyValue!);
          if (!ok) return;
          setCopied(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setCopied(false), 1800);
        }}
      >
        <CardSurface item={item} copied={copied} />
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Kullanıcı adı kopyalandı" : ""}
        </span>
      </motion.button>
    );
  }

  return (
    <motion.a
      {...motionProps}
      href={item.href}
      {...(item.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      <CardSurface item={item} />
    </motion.a>
  );
}

export default function App() {
  return (
    <AtmosFx
      preset="rain"
      density={0.85}
      speed={1}
      wind={-0.1}
      color="rgba(255, 231, 229, 0.6)"
      quality="auto"
      className="relative min-h-dvh overflow-hidden bg-[#030101] font-sans text-[#f4ecea] antialiased"
    >
      {/* Arka plan: Aceternity CloudShader (akan koyu kırmızı bulutlar) + vinyet + gren */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <CloudShader
          speed={0.9}
          count={6}
          skyTopColor="#190409"
          skyBottomColor="#040101"
          cloudColor="#5a111b"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-[radial-gradient(115%_90%_at_50%_42%,transparent_20%,rgba(0,0,0,0.55)_66%,rgba(0,0,0,0.88)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_38%,rgba(120,12,22,0.18),transparent_75%)]" />
        <div className="grain" />
      </div>

      <main className="stage">
        <header className="identity">
          <div className="logo-wrap">
            <img
              src="/logo.webp"
              width={640}
              height={547}
              alt="Yiğit Eren logosu"
              draggable={false}
              fetchPriority="high"
              className="logo-float block h-auto w-full select-none"
            />
          </div>
          <h1 className="identity-name m-0 mb-1.5 text-[clamp(2.3rem,8.4vw,2.85rem)] font-[650] leading-[1.02] tracking-[-0.035em] text-[#f4ecea]">
            Yiğit Eren
          </h1>
          <p className="identity-role m-0 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-[#f5dedd]/68">
            Bursa, Türkiye
          </p>
          {DESCRIPTION ? (
            <p className="identity-bio mx-auto mt-2.5 m-0 max-w-[31ch] text-[0.9rem] leading-[1.5] text-[#f3dfdd]/78 [text-wrap:balance]">
              {DESCRIPTION}
            </p>
          ) : null}
        </header>

        <nav aria-label="Bağlantılar" className="links">
          {LINKS.map((item) => (
            <LinkCard key={item.id} item={item} />
          ))}
        </nav>

        <footer className="site-foot">
          <span>© 2026 Yiğit Eren</span>
        </footer>
      </main>
    </AtmosFx>
  );
}
