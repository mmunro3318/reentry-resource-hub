import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function SectionHeading({ children }) {
  return (
    <h2 className="text-section-title mb-4" style={{ color: "var(--text-strong)" }}>
      {children}
    </h2>
  );
}

function TypographySection() {
  return (
    <section>
      <SectionHeading>Typography</SectionHeading>
      <div className="flex flex-col gap-3">
        <p className="text-page-title" style={{ color: "var(--text-strong)" }}>
          Page Title
        </p>
        <p className="text-section-title" style={{ color: "var(--text-strong)" }}>
          Section Title
        </p>
        <p className="text-body" style={{ color: "var(--text-default)" }}>
          Resources for justice-impacted individuals in King County, WA.
          Housing, employment, legal aid, and community support services.
        </p>
        <p className="text-label uppercase" style={{ color: "var(--text-muted)" }}>
          Label Text &middot; Category &middot; Status
        </p>
      </div>
    </section>
  );
}

function ButtonSection() {
  return (
    <section>
      <SectionHeading>Buttons</SectionHeading>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="destructive">Destructive</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>
      </div>
    </section>
  );
}

function CardSection() {
  return (
    <section>
      <SectionHeading>Cards</SectionHeading>
      <div className="max-w-sm">
        <Card>
          <CardHeader>
            <CardTitle>Housing Assistance</CardTitle>
            <CardDescription>
              Transitional housing programs for individuals re-entering the community.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-body" style={{ color: "var(--text-default)" }}>
              Provides temporary shelter and case management support for up to 18
              months. Includes job readiness workshops, financial literacy classes,
              and connections to permanent housing resources.
            </p>
          </CardContent>
          <CardFooter>
            <Button size="sm">View Details</Button>
          </CardFooter>
        </Card>
      </div>
    </section>
  );
}

function InputSection() {
  return (
    <section>
      <SectionHeading>Inputs</SectionHeading>
      <div className="flex flex-col gap-3 max-w-sm">
        <Input type="text" placeholder="Search resources..." />
        <Input type="text" placeholder="With placeholder text" />
        <Input type="text" placeholder="Disabled input" disabled />
      </div>
    </section>
  );
}

export default function PreviewPage() {
  return (
    <div
      className="min-h-screen relative"
      style={{ background: "linear-gradient(to bottom, var(--bg-0), var(--bg-1))" }}
    >
      {/* Radial vignette overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-label uppercase mb-2" style={{ color: "var(--accent-1)" }}>
            Component Sampler
          </p>
          <h1 className="text-page-title mb-2" style={{ color: "var(--text-strong)" }}>
            Dark Glass Teal
          </h1>
          <p className="text-body" style={{ color: "var(--text-muted)" }}>
            All installed shadcn/ui components rendered with the design token palette.
          </p>
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-12">
          <TypographySection />
          <ButtonSection />
          <CardSection />
          <InputSection />
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-label" style={{ color: "var(--text-faint)" }}>
            Dev preview only &middot; Not a production page
          </p>
        </div>
      </div>
    </div>
  );
}
