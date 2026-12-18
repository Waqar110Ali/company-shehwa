// features/home/components/TutorialSection.tsx
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  GraduationCap,
  Users,
} from "lucide-react";

import AuroraBackground from "@/components/effects/AuroraBackground";
import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import FadeUp from "@/components/motion/FadeUp";
import GlassCard from "@/components/premium/GlassCard";
import GradientText from "@/components/premium/GradientText";
import PremiumButton from "@/components/premium/PremiumButton";

const PILLARS = [
  {
    icon: GraduationCap,
    title: "Hands-On Workshops",
    text: "Live, instructor-led sessions on web development, AI fundamentals and modern tooling, focused on practical, real-world skills.",
  },
  {
    icon: Briefcase,
    title: "Job-Ready Skills",
    text: "Learn by building real projects with the same stack our engineers use on client work, so what you learn transfers straight to a job.",
  },
  {
    icon: Users,
    title: "Mentorship & Community",
    text: "Get guidance from working developers, ask questions in a supportive community and grow alongside other learners.",
  },
  {
    icon: Award,
    title: "Certificates of Completion",
    text: "Finish a workshop track and earn a certificate you can add to your CV and professional profiles.",
  },
];

const OUTCOMES = [
  "Open to students, graduates and career-switchers",
  "Beginner-friendly — no prior experience needed",
  "Practical, project-based learning",
  "Learn at your own pace after each live session",
];

export default function TutorialSection() {
  return (
    <AuroraBackground>
      <Section className="relative py-28">
        <Container>
          <FadeUp>
            <div className="mx-auto max-w-4xl text-center">
              <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-xl">
                Learn With Us
              </span>

              <h2 className="mt-8 text-5xl font-black text-white lg:text-6xl">
                Practical Workshops,
                <GradientText> Real Skills</GradientText>
              </h2>

              <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300">
                We believe quality tech education should be accessible to everyone.
                That's why we're running affordable workshops that help learners build
                practical, in-demand skills and take their first step into the
                tech industry.
              </p>
            </div>
          </FadeUp>

          <div className="mt-20 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {PILLARS.map(({ icon: Icon, title, text }, i) => (
              <FadeUp key={title} delay={i * 0.1}>
                <GlassCard className="h-full p-8">
                  <div className="inline-flex rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3 text-cyan-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{text}</p>
                </GlassCard>
              </FadeUp>
            ))}
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <FadeUp>
              <GlassCard className="h-full p-10">
                <div className="flex items-center gap-3">
                  <BookOpen className="text-emerald-400" size={22} />
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
                    Enrolling Now
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold text-white">Current Workshops</h3>
                <div className="mt-6 space-y-4">
                  {OUTCOMES.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="shrink-0 text-emerald-400" />
                      <span className="text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </FadeUp>

            <FadeUp delay={0.15}>
              <GlassCard className="h-full p-10">
                <div className="flex items-center gap-3">
                  <Clock className="text-violet-400" size={22} />
                  <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-violet-300">
                    Coming Soon
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-bold text-white">Expert Mentors &amp; More Resources</h3>
                <p className="mt-6 leading-7 text-slate-300">
                  We're bringing in highly qualified industry professionals as
                  instructors, along with expanded course material, recorded
                  sessions, practice projects and learning resources. Join a
                  workshop today and be the first to access them.
                </p>
              </GlassCard>
            </FadeUp>
          </div>

          <FadeUp delay={0.2}>
            <div className="mt-16 flex justify-center">
              <Link to="/tutorial">
                <PremiumButton>
                  Explore Tutorials
                  <ArrowRight className="ml-2 h-5 w-5" />
                </PremiumButton>
              </Link>
            </div>
          </FadeUp>
        </Container>
      </Section>
    </AuroraBackground>
  );
}
