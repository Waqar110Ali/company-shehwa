import { Link } from "react-router-dom";

import Container from "@/components/common/Container";
import Section from "@/components/common/Section";
import AuroraBackground from "@/components/effects/AuroraBackground";
import GradientBlob from "@/components/effects/GradientBlob";
import FadeUp from "@/components/motion/FadeUp";
import GlassCard from "@/components/premium/GlassCard";
import GradientText from "@/components/premium/GradientText";
import PremiumButton from "@/components/premium/PremiumButton";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  FileVideo,
  GitBranch,
  Layout,
  Server,
  UserCheck,
  Users,
} from "lucide-react";

const TRACKS = [
  { icon: Layout, title: "Frontend Development", text: "HTML, CSS, JavaScript and React — build responsive, modern user interfaces." },
  { icon: Server, title: "Backend Development", text: "APIs, databases and authentication with Node.js and MongoDB." },
  { icon: Bot, title: "AI Fundamentals", text: "Understand AI tools and learn to integrate them into real applications." },
  { icon: Code2, title: "Programming Basics", text: "Problem solving, logic and clean code habits for complete beginners." },
  { icon: GitBranch, title: "Git & Teamwork", text: "Version control and the collaboration workflow used by professional teams." },
  { icon: Briefcase, title: "Career Readiness", text: "Build a portfolio, write a strong CV and prepare for your first tech role." },
];

const AUDIENCE = [
  "Students who want practical skills beyond the classroom",
  "Fresh graduates preparing for their first job",
  "Career-switchers moving into tech",
  "Freelancers looking to upgrade their skills",
];

const APPROACH = [
  "Live, instructor-led workshop sessions",
  "Project-based learning with real-world tasks",
  "Lectures you can revisit at your own pace",
  "Progress tracking from enrolment to completion",
];

const COMING_SOON = [
  { icon: UserCheck, title: "Industry Experts", text: "Highly qualified professionals joining as instructors and mentors." },
  { icon: FileVideo, title: "Recorded Sessions", text: "A growing library of recorded lectures to learn anytime." },
  { icon: BookOpen, title: "More Resources", text: "Expanded course material, practice projects and guides." },
  { icon: Users, title: "Learner Community", text: "A space to connect, ask questions and grow with other learners." },
];

const FAQS = [
  { q: "Do I need prior experience?", a: "No. Our beginner workshops start from the basics, and advanced tracks build on them step by step." },
  { q: "How do I enroll?", a: "Register your learning profile, choose a course and submit your payment proof. Once verified, your course access is activated." },
  { q: "How do coins work?", a: "Coins are added to your wallet when your enrolment is approved, and you use them to unlock lectures in your course." },
  { q: "Are the workshops online?", a: "Yes. Sessions and course content are available online, so you can learn from anywhere." },
];

function SectionHeading({
  badge,
  title,
  highlight,
  text,
}: {
  badge: string;
  title: string;
  highlight: string;
  text?: string;
}) {
  return (
    <FadeUp>
      <div className="mx-auto max-w-3xl text-center">
        <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-xl">
          {badge}
        </span>
        <h2 className="mt-8 text-4xl font-black text-white lg:text-5xl">
          {title}
          <GradientText>{highlight}</GradientText>
        </h2>
        {text && <p className="mt-6 text-lg leading-8 text-slate-300">{text}</p>}
      </div>
    </FadeUp>
  );
}

export default function TutorialLandingPage() {
  const steps = [
    {
      title: "Register",
      text: "Create your learning profile and start your student journey.",
    },
    {
      title: "Enroll & Pay",
      text: "Choose a course and submit your Easypaisa payment proof for verification.",
    },
    {
      title: "Learn & Earn",
      text: "Use coins to unlock lectures and keep each course access protected and traceable.",
    },
  ];

  return (
    <AuroraBackground>
      <Section className="relative overflow-hidden py-20 lg:py-28">
        <GradientBlob className="left-[-150px] top-[-80px]" />
        <GradientBlob className="right-[-180px] bottom-[-120px]" />

        <Container>
          <div className="mx-auto max-w-5xl text-center">
            <FadeUp>
              <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-200 backdrop-blur-xl">
                Shehwa Tutorials
              </span>
            </FadeUp>

            <FadeUp delay={0.12}>
              <h1 className="mt-8 text-5xl font-black leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
                <GradientText>Learn with structure.</GradientText>
                <span className="mt-2 block text-slate-200">Unlock with coins.</span>
              </h1>
            </FadeUp>

            <FadeUp delay={0.25}>
              <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-300">
                A premium learning flow designed for verified students, secure course access, and coin-based lecture gating.
              </p>
            </FadeUp>

            <FadeUp delay={0.35}>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link to="/tutorial/register">
                  <PremiumButton>Join now</PremiumButton>
                </Link>
                <Link to="/tutorial/courses">
                  <PremiumButton variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white hover:text-slate-900">
                    Browse courses
                  </PremiumButton>
                </Link>
              </div>
            </FadeUp>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <FadeUp key={step.title} delay={0.12 + index * 0.12}>
                <GlassCard className="h-full p-6 text-left">
                  <div className="mb-5 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                    0{index + 1}
                  </div>
                  <h2 className="mb-3 text-2xl font-semibold text-white">{step.title}</h2>
                  <p className="text-base leading-7 text-slate-300">{step.text}</p>
                </GlassCard>
              </FadeUp>
            ))}
          </div>
        </Container>
      </Section>

      {/* What you'll learn */}
      <Section className="relative py-20">
        <Container>
          <SectionHeading
            badge="Learning Tracks"
            title="What You'll"
            highlight=" Learn"
            text="Practical workshops built around the skills companies are hiring for today."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TRACKS.map(({ icon: Icon, title, text }, i) => (
              <FadeUp key={title} delay={i * 0.08}>
                <GlassCard className="h-full p-7">
                  <div className="inline-flex rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3 text-cyan-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{text}</p>
                </GlassCard>
              </FadeUp>
            ))}
          </div>
        </Container>
      </Section>

      {/* Who it's for + how we teach */}
      <Section className="relative py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <FadeUp>
              <GlassCard className="h-full p-10">
                <h3 className="text-2xl font-bold text-white">Who It's For</h3>
                <div className="mt-6 space-y-4">
                  {AUDIENCE.map((item) => (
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
                <h3 className="text-2xl font-bold text-white">How We Teach</h3>
                <div className="mt-6 space-y-4">
                  {APPROACH.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="shrink-0 text-cyan-400" />
                      <span className="text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </FadeUp>
          </div>
        </Container>
      </Section>

      {/* Coming soon */}
      <Section className="relative py-20">
        <Container>
          <SectionHeading
            badge="Coming Soon"
            title="Growing With"
            highlight=" Our Learners"
            text="Our workshops are running now, and we're expanding the program with more experts and resources."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMING_SOON.map(({ icon: Icon, title, text }, i) => (
              <FadeUp key={title} delay={i * 0.08}>
                <GlassCard className="h-full p-7">
                  <div className="inline-flex rounded-2xl border border-violet-400/20 bg-violet-500/10 p-3 text-violet-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-400">{text}</p>
                </GlassCard>
              </FadeUp>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section className="relative py-20">
        <Container>
          <SectionHeading badge="FAQ" title="Common" highlight=" Questions" />
          <div className="mx-auto mt-14 max-w-3xl space-y-4">
            {FAQS.map(({ q, a }) => (
              <details
                key={q}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl"
              >
                <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                  {q}
                </summary>
                <p className="mt-3 leading-7 text-slate-300">{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section className="relative py-24">
        <Container>
          <FadeUp>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-4xl font-black text-white lg:text-5xl">
                Ready to <GradientText>start learning?</GradientText>
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Register today, pick a workshop and take your first step into tech.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link to="/tutorial/register">
                  <PremiumButton>
                    Join now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </PremiumButton>
                </Link>
                <Link to="/tutorial/courses">
                  <PremiumButton variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white hover:text-slate-900">
                    Browse courses
                  </PremiumButton>
                </Link>
              </div>
            </div>
          </FadeUp>
        </Container>
      </Section>
    </AuroraBackground>
  );
}
