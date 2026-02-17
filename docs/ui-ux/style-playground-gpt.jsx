"use client";

import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  LayoutGrid,
  Users,
  BookOpen,
  Settings,
} from "lucide-react";

// shadcn components (assumes you’ve installed these)
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/**
 * Canvas artifact: single-file demo page.
 * - Dark Glass Teal theme
 * - Book Cream theme w/ oxidized copper accent
 * - Font switching (Inter/Manrope/IBM Plex Sans) via next/font variables
 * - Collapsible sidebar (minimal collapsed mode: icons only + expand button)
 */

type Theme = "dark" | "book";

type FontChoice = "inter" | "manrope" | "plex";

function setHtmlAttr(name: string, value: string) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute(name, value);
}

const GlobalStyles = () => (
  <style jsx global>{`
    /* ---------- Base / Tokens ---------- */
    :root {
      --radius: 18px;

      /* Default = Dark Glass Teal */
      --bg-0: 19 26 29; /* #131A1D */
      --bg-1: 27 35 38; /* #1B2326 */
      --bg-2: 32 42 46; /* #202A2E */

      --text-strong: 195 199 202; /* #C3C7CA */
      --text: 170 178 182; /* #AAB2B6 */
      --text-muted: 127 138 144; /* #7F8A90 */
      --text-faint: 94 106 113; /* #5E6A71 */

      --border-subtle: 255 255 255 / 0.06;
      --border-default: 255 255 255 / 0.10;

      --accent-0: 165 188 192; /* mist teal */
      --accent-1: 106 156 165; /* teal */
      --accent-2: 101 147 156;

      --ring: 106 156 165 / 0.45;

      /* Font switching (expected to be set by next/font variables)
         - layout should define: --font-sans-a, --font-sans-b, --font-sans-c
      */
      --font-sans: var(--font-sans-a, ui-sans-serif);
    }

    html[data-font="inter"] { --font-sans: var(--font-sans-a, ui-sans-serif); }
    html[data-font="manrope"] { --font-sans: var(--font-sans-b, ui-sans-serif); }
    html[data-font="plex"] { --font-sans: var(--font-sans-c, ui-sans-serif); }

    html[data-theme="dark"] {
      /* already :root */
    }

    html[data-theme="book"] {
      /* Book Cream + oxidized copper accent (warm, modern, not sterile) */
      --bg-0: 246 240 230; /* paper */
      --bg-1: 240 232 218; /* paper shadow */
      --bg-2: 232 223 208; /* raised */

      --text-strong: 32 28 23;
      --text: 56 50 41;
      --text-muted: 100 90 78;
      --text-faint: 126 115 100;

      --border-subtle: 26 20 15 / 0.11;
      --border-default: 26 20 15 / 0.16;

      /* oxidized copper / patina */
      --accent-0: 200 163 122; /* warm highlight */
      --accent-1: 163 117 77;  /* copper */
      --accent-2: 122 90 62;   /* deeper copper */

      --ring: 163 117 77 / 0.32;
    }

    html, body { height: 100%; }

    body {
      font-family: var(--font-sans);
      color: rgb(var(--text));
      background:
        radial-gradient(1200px 800px at 50% 15%, rgba(var(--accent-1) / 0.10), transparent 60%),
        linear-gradient(180deg, rgb(var(--bg-0)), rgb(var(--bg-1)));
    }

    /* Vignette overlay */
    body::before {
      content: "";
      position: fixed;
      inset: 0;
      pointer-events: none;
      background: radial-gradient(1200px 900px at 50% 30%, transparent 40%, rgba(0,0,0,0.40) 100%);
      opacity: 0.55;
      mix-blend-mode: multiply;
    }

    /* In book mode: warm, softer vignette */
    html[data-theme="book"] body::before {
      background: radial-gradient(1200px 900px at 50% 30%, transparent 45%, rgba(55, 35, 20, 0.20) 100%);
      opacity: 0.62;
      mix-blend-mode: multiply;
    }

    /* ---------- Recipes ---------- */
    .ui-glass {
      background: rgba(var(--bg-1) / 0.55);
      border: 1px solid rgb(var(--border-default));
      border-radius: var(--radius);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      box-shadow:
        0 20px 70px rgba(0,0,0,0.50),
        inset 0 1px 0 rgba(255,255,255,0.04);
    }

    html[data-theme="book"] .ui-glass {
      background: rgba(var(--bg-1) / 0.78);
      box-shadow:
        0 18px 60px rgba(30, 20, 10, 0.18),
        inset 0 1px 0 rgba(255,255,255,0.24);
    }

    .ui-surface {
      background: rgba(var(--bg-0) / 0.30);
      border: 1px solid rgb(var(--border-subtle));
      border-radius: 14px;
    }

    .ui-focus:focus-visible {
      outline: none;
      box-shadow: 0 0 0 3px rgba(var(--ring));
      border-color: rgba(var(--accent-1) / 0.55);
    }

    /* Sidebar buttons: minimal + premium */
    .navbtn {
      display: flex;
      width: 100%;
      align-items: center;
      gap: 12px;
      border-radius: 18px;
      padding: 10px 12px;
      text-align: left;
      transition: background 160ms ease, border-color 160ms ease;
    }

    .navbtn:hover { background: rgba(255,255,255,0.05); }

    html[data-theme="book"] .navbtn:hover { background: rgba(0,0,0,0.04); }

    .navbtn--active {
      background: rgba(var(--accent-1) / 0.14);
      border: 1px solid rgba(var(--accent-1) / 0.18);
    }

    .navicon {
      display: flex;
      height: 38px;
      width: 38px;
      align-items: center;
      justify-content: center;
      border-radius: 18px;
      border: 1px solid rgba(255,255,255,0.10);
      background: rgba(255,255,255,0.05);
    }

    html[data-theme="book"] .navicon {
      border: 1px solid rgba(0,0,0,0.10);
      background: rgba(0,0,0,0.03);
    }

    .chip {
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.10);
      background: rgba(255,255,255,0.05);
      padding: 6px 10px;
      font-size: 12px;
      color: rgb(var(--text-muted));
    }

    html[data-theme="book"] .chip {
      border: 1px solid rgba(0,0,0,0.10);
      background: rgba(0,0,0,0.03);
    }
  `}</style>
);

export default function StylePlaygroundCanvas() {
  const [collapsed, setCollapsed] = React.useState(false);
  const [theme, setTheme] = React.useState<Theme>("dark");
  const [font, setFont] = React.useState<FontChoice>("manrope");

  React.useEffect(() => setHtmlAttr("data-theme", theme), [theme]);
  React.useEffect(() => setHtmlAttr("data-font", font), [font]);

  return (
    <div className="min-h-screen p-6 md:p-10">
      <GlobalStyles />

      <div className="ui-glass mx-auto flex min-h-[86vh] w-full max-w-6xl overflow-hidden">
        {/* Sidebar */}
        <aside
          className={[
            "relative",
            "transition-[width] duration-200",
            collapsed ? "w-[72px]" : "w-[260px]",
            "border-r border-white/10",
          ].join(" ")}
        >
          <div className="flex items-center justify-between px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-2xl border border-white/10 bg-white/5" />
              {!collapsed && (
                <div className="leading-tight">
                  <div className="text-[13px] font-medium text-[rgb(var(--text-strong))]">
                    Resource Hub
                  </div>
                  <div className="text-[11px] text-[rgb(var(--text-muted))]">Premium / Subtle</div>
                </div>
              )}
            </div>

            {/* Expand/collapse button always visible */}
            <Button
              variant="ghost"
              size="icon"
              className="rounded-xl"
              onClick={() => setCollapsed((v) => !v)}
              aria-label="Toggle sidebar"
            >
              {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            </Button>
          </div>

          <nav className="px-2 py-2">
            <NavItem collapsed={collapsed} icon={<LayoutGrid size={18} />} label="Dashboard" active />
            <NavItem collapsed={collapsed} icon={<Users size={18} />} label="Contacts" />
            <NavItem collapsed={collapsed} icon={<BookOpen size={18} />} label="Knowledge Base" />
            <NavItem collapsed={collapsed} icon={<Settings size={18} />} label="Settings" />
          </nav>

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 p-3">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-xl border border-white/10 bg-white/5" />
              {!collapsed && (
                <div className="min-w-0">
                  <div className="truncate text-[12px] text-[rgb(var(--text-strong))]">Signed in</div>
                  <div className="truncate text-[11px] text-[rgb(var(--text-muted))]">demo@local</div>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 md:p-8">
          {/* Top bar */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-[22px] font-medium text-[rgb(var(--text-strong))]">Contacts</h1>
              <p className="mt-1 text-[12px] text-[rgb(var(--text-muted))]">
                Glass UI + copper-book light mode + font switching.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Theme */}
              <Select value={theme} onValueChange={(v) => setTheme(v as Theme)}>
                <SelectTrigger className="ui-focus h-9 w-[180px] rounded-xl border-white/10 bg-white/5 text-[12px]">
                  <SelectValue placeholder="Theme" />
                </SelectTrigger>
                <SelectContent className="ui-glass border-white/10">
                  <SelectItem value="dark">Dark Glass Teal</SelectItem>
                  <SelectItem value="book">Book Cream (Copper)</SelectItem>
                </SelectContent>
              </Select>

              {/* Font */}
              <Select value={font} onValueChange={(v) => setFont(v as FontChoice)}>
                <SelectTrigger className="ui-focus h-9 w-[180px] rounded-xl border-white/10 bg-white/5 text-[12px]">
                  <SelectValue placeholder="Font" />
                </SelectTrigger>
                <SelectContent className="ui-glass border-white/10">
                  <SelectItem value="inter">Inter (neutral)</SelectItem>
                  <SelectItem value="manrope">Manrope (premium)</SelectItem>
                  <SelectItem value="plex">IBM Plex Sans (tech)</SelectItem>
                </SelectContent>
              </Select>

              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 opacity-60"
                  size={16}
                />
                <Input
                  className="ui-focus h-9 w-[240px] rounded-xl border-white/10 bg-white/5 pl-9 text-[12px]"
                  placeholder="Search…"
                />
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6">
            <Tabs defaultValue="support">
              <TabsList className="rounded-2xl border border-white/10 bg-white/5 p-1">
                <TabsTrigger value="support" className="rounded-xl text-[12px]">
                  Support
                </TabsTrigger>
                <TabsTrigger value="contact" className="rounded-xl text-[12px]">
                  Contact Form
                </TabsTrigger>
                <TabsTrigger value="faq" className="rounded-xl text-[12px]">
                  FAQ
                </TabsTrigger>
              </TabsList>

              <TabsContent value="support" className="mt-5">
                <Grid />
              </TabsContent>

              <TabsContent value="contact" className="mt-5">
                <ContactFormCard />
              </TabsContent>

              <TabsContent value="faq" className="mt-5">
                <FaqCard />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({
  collapsed,
  icon,
  label,
  active,
}: {
  collapsed: boolean;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  // Minimal collapsed mode: icons only, no tooltips.
  return (
    <button className={["navbtn", active ? "navbtn--active" : ""].join(" ")}>
      <div className="navicon">{icon}</div>
      {!collapsed && (
        <div className="min-w-0">
          <div className="truncate text-[12px] text-[rgb(var(--text-strong))]">{label}</div>
          <div className="truncate text-[11px] text-[rgb(var(--text-muted))]">{active ? "Active" : "—"}</div>
        </div>
      )}
    </button>
  );
}

function Grid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card className="ui-glass border-white/10">
        <CardHeader>
          <CardTitle className="text-[14px] font-medium text-[rgb(var(--text-strong))]">
            Typography Preview
          </CardTitle>
          <CardDescription className="text-[12px] text-[rgb(var(--text-muted))]">
            Swap fonts above and feel the hierarchy.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-[18px] font-medium text-[rgb(var(--text-strong))]">Heading Example</div>
          <p className="text-[13px] leading-relaxed text-[rgb(var(--text))]">
            Body text should be calm and readable. Keep contrast premium—no bright whites.
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="chip">Muted labels</span>
            <span className="chip">Soft borders</span>
            <span className="chip">Glass panels</span>
            <span className="chip">Copper accent (book)</span>
          </div>
          <p className="text-[12px] text-[rgb(var(--text-muted))]">
            Tiny text should still hold up at 11–12px.
          </p>
        </CardContent>
      </Card>

      <Card className="ui-glass border-white/10">
        <CardHeader>
          <CardTitle className="text-[14px] font-medium text-[rgb(var(--text-strong))]">
            Inputs & States
          </CardTitle>
          <CardDescription className="text-[12px] text-[rgb(var(--text-muted))]">
            Focus ring + subtle surfaces + restrained accents.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-3 md:grid-cols-2">
            <Input className="ui-focus rounded-xl border-white/10 bg-white/5 text-[12px]" placeholder="First name" />
            <Input className="ui-focus rounded-xl border-white/10 bg-white/5 text-[12px]" placeholder="Last name" />
          </div>

          <Select defaultValue="email">
            <SelectTrigger className="ui-focus rounded-xl border-white/10 bg-white/5 text-[12px]">
              <SelectValue placeholder="Preferred channel" />
            </SelectTrigger>
            <SelectContent className="ui-glass border-white/10">
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="phone">Phone</SelectItem>
              <SelectItem value="slack">Slack</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex gap-2">
            <Button className="rounded-xl bg-[rgba(var(--accent-1)/0.18)] text-[rgb(var(--text-strong))] hover:bg-[rgba(var(--accent-1)/0.26)]">
              Primary (subtle)
            </Button>
            <Button variant="ghost" className="rounded-xl hover:bg-white/5">
              Secondary
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ContactFormCard() {
  return (
    <Card className="ui-glass border-white/10">
      <CardHeader>
        <CardTitle className="text-[14px] font-medium text-[rgb(var(--text-strong))]">
          Contact Form
        </CardTitle>
        <CardDescription className="text-[12px] text-[rgb(var(--text-muted))]">
          Structured fields + clean CTA. Designed to match the reference architecture.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Support" placeholder="Billing, Tech, Sales…" />
          <Field label="General Inquiry" placeholder="Subject line" />
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <Field label="Full Name" placeholder="Your name" />
          <Field label="Email" placeholder="you@domain.com" />
        </div>

        <div>
          <div className="mb-2 text-[11px] font-medium tracking-wide text-[rgb(var(--text-muted))]">Message</div>
          <textarea
            className="ui-focus ui-surface h-28 w-full resize-none rounded-2xl px-4 py-3 text-[12px] text-[rgb(var(--text))] placeholder:text-[rgb(var(--text-faint))]"
            placeholder="Write your message…"
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="text-[11px] text-[rgb(var(--text-muted))]">We typically respond within 1–2 business days.</div>
          <Button className="rounded-xl bg-[rgba(var(--accent-1)/0.18)] text-[rgb(var(--text-strong))] hover:bg-[rgba(var(--accent-1)/0.26)]">
            Submit
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <div className="mb-2 text-[11px] font-medium tracking-wide text-[rgb(var(--text-muted))]">{label}</div>
      <Input className="ui-focus ui-surface rounded-2xl px-4 text-[12px]" placeholder={placeholder} />
    </div>
  );
}

function FaqCard() {
  return (
    <Card className="ui-glass border-white/10">
      <CardHeader>
        <CardTitle className="text-[14px] font-medium text-[rgb(var(--text-strong))]">FAQ</CardTitle>
        <CardDescription className="text-[12px] text-[rgb(var(--text-muted))]">
          Secondary information uses muted hierarchy.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FaqItem q="Book Cream isn’t sterile—why?" a="Warm paper surfaces + copper patina accent + gentle shadows." />
        <FaqItem q="Where does the accent appear?" a="Focus rings, selected states, subtle CTAs, hover washes." />
        <FaqItem q="Why no tooltips on collapsed sidebar?" a="Minimalist feel. Icons only; expand when you need labels." />
      </CardContent>
    </Card>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-[12px] font-medium text-[rgb(var(--text-strong))]">{q}</div>
      <div className="mt-1 text-[12px] leading-relaxed text-[rgb(var(--text-muted))]">{a}</div>
    </div>
  );
}
