import { Inter, Manrope, IBM_Plex_Sans, Sora } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ibm-plex",
});
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

const fonts = [
  {
    name: "Inter",
    css: inter.className,
    vibe: "Invisible workhorse",
    desc: "Clean, neutral, highly legible. Used everywhere from GitHub to Linear. Disappears into the UI — never distracts.",
  },
  {
    name: "Manrope",
    css: manrope.className,
    vibe: "Friendly geometric",
    desc: "Rounder letterforms with a distinctive personality. Feels modern and warm without trying too hard.",
  },
  {
    name: "IBM Plex Sans",
    css: ibmPlex.className,
    vibe: "Engineered precision",
    desc: "Squared terminals give it a technical, engineered feel. Great for data-heavy dashboards. Says 'I mean business.'",
  },
  {
    name: "Sora",
    css: sora.className,
    vibe: "Bold futurist",
    desc: "Wider letterforms with geometric flair. The most distinctive option — feels futuristic and designed.",
  },
];

/* --- Dark Glass Teal palette --- */
const dark = {
  bg0: "#131A1D",
  bg1: "#1B2326",
  bg2: "#202A2E",
  bg3: "#243036",
  textStrong: "#C3C7CA",
  text: "#AAB2B6",
  textMuted: "#7F8A90",
  textFaint: "#5E6A71",
  accent1: "#6A9CA5",
  accent0: "#A5BCC0",
  accent3: "#94AAAD",
  glass: "rgba(27,35,38,0.55)",
  border: "rgba(255,255,255,0.10)",
  shadow: "0 16px 50px rgba(0,0,0,0.55)",
  innerHL: "inset 0 1px 0 rgba(255,255,255,0.04)",
  divider: "rgba(255,255,255,0.05)",
  primaryBg: "rgba(106,156,165,0.18)",
  primaryBorder: "rgba(106,156,165,0.35)",
  ghostBorder: "rgba(255,255,255,0.10)",
  inputBg: "rgba(19,26,29,0.35)",
  inputBorder: "rgba(255,255,255,0.08)",
};

/* --- Light Warm Parchment + Oxidized Copper palette --- */
const light = {
  bg0: "#F5F0E8",
  bg1: "#EDE7DB",
  bg2: "#E5DFD3",
  bg3: "#DDD6C8",
  textStrong: "#2C2520",
  text: "#4A4035",
  textMuted: "#7A6F62",
  textFaint: "#A89E90",
  accent1: "#A0715A",
  accent0: "#C4967A",
  glass: "rgba(237,231,219,0.65)",
  border: "rgba(0,0,0,0.08)",
  shadow: "0 16px 50px rgba(0,0,0,0.08)",
  innerHL: "inset 0 1px 0 rgba(255,255,255,0.5)",
  divider: "rgba(0,0,0,0.06)",
  primaryBg: "rgba(160,113,90,0.15)",
  primaryBorder: "rgba(160,113,90,0.30)",
  ghostBorder: "rgba(0,0,0,0.08)",
  inputBg: "rgba(255,255,255,0.6)",
  inputBorder: "rgba(0,0,0,0.08)",
};

function themeFor(mode) {
  return mode === "dark" ? dark : light;
}

function GlassCard({ children, theme = "dark" }) {
  const t = themeFor(theme);
  return (
    <div
      style={{
        background: t.glass,
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        border: `1px solid ${t.border}`,
        boxShadow: `${t.shadow}, ${t.innerHL}`,
        borderRadius: "18px",
        padding: "28px",
      }}
    >
      {children}
    </div>
  );
}

function SampleButton({ label, variant = "primary", theme = "dark" }) {
  const t = themeFor(theme);
  const styles =
    variant === "primary"
      ? {
          background: t.primaryBg,
          color: t.accent1,
          border: `1px solid ${t.primaryBorder}`,
          padding: "10px 22px",
          borderRadius: "12px",
          fontSize: "13px",
          fontWeight: 500,
          cursor: "pointer",
          letterSpacing: "0.01em",
          fontFamily: "inherit",
        }
      : {
          background: "transparent",
          color: t.textMuted,
          border: `1px solid ${t.ghostBorder}`,
          padding: "10px 22px",
          borderRadius: "12px",
          fontSize: "13px",
          fontWeight: 500,
          cursor: "pointer",
          fontFamily: "inherit",
        };
  return <button style={styles}>{label}</button>;
}

function SampleInput({ placeholder, theme = "dark" }) {
  const t = themeFor(theme);
  return (
    <input
      placeholder={placeholder}
      readOnly
      style={{
        background: t.inputBg,
        border: `1px solid ${t.inputBorder}`,
        color: t.text,
        padding: "10px 14px",
        borderRadius: "12px",
        fontSize: "13px",
        width: "100%",
        outline: "none",
        fontFamily: "inherit",
        boxSizing: "border-box",
      }}
    />
  );
}

function TypeScale({ theme = "dark" }) {
  const t = themeFor(theme);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <div
        style={{
          fontSize: "28px",
          fontWeight: 600,
          color: t.textStrong,
          lineHeight: 1.2,
        }}
      >
        Page Title
      </div>
      <div
        style={{
          fontSize: "15px",
          fontWeight: 500,
          color: t.textStrong,
        }}
      >
        Section Title
      </div>
      <div
        style={{
          fontSize: "13px",
          fontWeight: 400,
          color: t.text,
          lineHeight: 1.6,
        }}
      >
        Resources for justice-impacted individuals in King County, WA. Housing,
        employment, legal aid, and community support services.
      </div>
      <div
        style={{
          fontSize: "11px",
          fontWeight: 500,
          color: t.textMuted,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
        }}
      >
        Label Text &middot; Category &middot; Status
      </div>
    </div>
  );
}

function FontShowcase({ font, theme = "dark" }) {
  const t = themeFor(theme);

  return (
    <div className={font.css}>
      <GlassCard theme={theme}>
        {/* Font name + vibe + description */}
        <div style={{ marginBottom: "20px" }}>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 500,
              color: t.accent1,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "4px",
            }}
          >
            {font.vibe}
          </div>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              color: t.textStrong,
              marginBottom: "6px",
            }}
          >
            {font.name}
          </div>
          <div
            style={{
              fontSize: "13px",
              color: t.textMuted,
              lineHeight: 1.55,
            }}
          >
            {font.desc}
          </div>
        </div>

        {/* Type scale demo */}
        <div
          style={{
            borderTop: `1px solid ${t.divider}`,
            paddingTop: "20px",
          }}
        >
          <TypeScale theme={theme} />
        </div>

        {/* Input + buttons */}
        <div
          style={{
            borderTop: `1px solid ${t.divider}`,
            paddingTop: "20px",
            marginTop: "20px",
          }}
        >
          <div style={{ marginBottom: "12px" }}>
            <SampleInput placeholder="Search resources..." theme={theme} />
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <SampleButton label="Approve" variant="primary" theme={theme} />
            <SampleButton label="Reject" variant="ghost" theme={theme} />
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export default function FontPreviewPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(to bottom, ${dark.bg0}, ${dark.bg1})`,
        position: "relative",
      }}
    >
      {/* Dark radial vignette overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "48px 24px",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "48px", textAlign: "center" }}>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 500,
              color: dark.accent1,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Design Preview
          </div>
          <h1
            style={{
              fontSize: "32px",
              fontWeight: 600,
              color: dark.textStrong,
              marginBottom: "8px",
            }}
          >
            Font &amp; Style Comparison
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: dark.textMuted,
              maxWidth: "520px",
              margin: "0 auto",
              lineHeight: 1.6,
            }}
          >
            Each card uses a different Google Font. Compare the type scale,
            labels, body text, inputs, and buttons across two theme palettes to
            find the right feel.
          </p>
        </div>

        {/* === DARK GLASS TEAL SECTION === */}
        <div style={{ marginBottom: "64px" }}>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: dark.accent3,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              marginBottom: "24px",
              textAlign: "center",
            }}
          >
            Dark Glass Teal
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {fonts.map((f) => (
              <FontShowcase key={`dark-${f.name}`} font={f} theme="dark" />
            ))}
          </div>
        </div>

        {/* === LIGHT WARM PARCHMENT SECTION === */}
        <div
          style={{
            borderRadius: "28px",
            background: `linear-gradient(to bottom, ${light.bg0}, ${light.bg1})`,
            padding: "48px 24px",
            position: "relative",
          }}
        >
          {/* Subtle vignette for light container */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "28px",
              background:
                "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.04) 100%)",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: light.accent1,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                marginBottom: "8px",
                textAlign: "center",
              }}
            >
              Warm Parchment &amp; Oxidized Copper
            </div>
            <p
              style={{
                fontSize: "13px",
                color: light.textMuted,
                textAlign: "center",
                marginBottom: "24px",
                maxWidth: "460px",
                marginLeft: "auto",
                marginRight: "auto",
                lineHeight: 1.55,
              }}
            >
              Soft creams and aged paper tones. Burnt copper accents instead of
              teal. Same fonts, different mood.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "24px",
              }}
            >
              {fonts.map((f) => (
                <FontShowcase key={`light-${f.name}`} font={f} theme="light" />
              ))}
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div
          style={{
            marginTop: "48px",
            textAlign: "center",
            fontSize: "12px",
            color: dark.textFaint,
          }}
        >
          Dev preview only &middot; Not a production page &middot;{" "}
          <span style={{ color: dark.accent1 }}>/preview/fonts</span>
        </div>
      </div>
    </div>
  );
}
