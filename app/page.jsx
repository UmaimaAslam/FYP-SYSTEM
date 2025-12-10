import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GraduationCap, Users, FileText, BarChart3, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <span className="font-semibold text-lg">FYP Management System</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/register">
              <Button variant="outline">Register</Button>
            </Link>
            <Link href="/login">
              <Button>Sign In</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-balance">
          Final Year Project
          <br />
          <span className="text-primary">Management System</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
          A comprehensive platform for managing final year projects. Students can submit proposals, supervisors can
          review and provide feedback, and administrators can oversee the entire process.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/register">
            <Button size="lg" variant="outline" className="gap-2">
              Register Now <Users className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" className="gap-2">
              Sign In <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl font-bold mb-12">Key Features</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={FileText}
              title="Project Submission"
              description="Students can easily submit FYP proposals with detailed AS-IS and TO-BE process documentation."
            />
            <FeatureCard
              icon={Users}
              title="Role-Based Access"
              description="Dedicated dashboards for Students, Supervisors, Admins, and Clients with specific features."
            />
            <FeatureCard
              icon={BarChart3}
              title="Analysis Tools"
              description="Comprehensive analysis features including Value-Added, Stakeholder, and Root-Cause Analysis."
            />
            <FeatureCard
              icon={GraduationCap}
              title="Progress Tracking"
              description="Track project progress, receive feedback, and monitor submission status in real-time."
            />
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join Bahria University's FYP Management System today and streamline your final year project workflow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="gap-2">
                Create Account <Users className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="gap-2">
                Sign In <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>FYP Management System - React Frontend for ASP.NET Core Web API</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}
