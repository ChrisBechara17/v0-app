import Link from "next/link"
import { CheckCircle, Zap, Shield, ArrowRight, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 gradient-hero opacity-10 animate-gradient" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-soft stagger-2" />
        
        <nav className="relative z-10 flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center animate-float">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">TaskFlow</span>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              href="/auth/login" 
              className="px-4 py-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              Log in
            </Link>
            <Link 
              href="/auth/sign-up" 
              className="px-5 py-2.5 gradient-primary text-primary-foreground rounded-xl font-medium hover-lift"
            >
              Get Started
            </Link>
          </div>
        </nav>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              Simple. Beautiful. Productive.
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in stagger-1">
              Manage tasks with{" "}
              <span className="text-transparent bg-clip-text gradient-primary">
                clarity
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 animate-fade-in stagger-2">
              A modern task management app designed to help you stay organized, 
              focused, and productive. No clutter, just results.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in stagger-3">
              <Link 
                href="/auth/sign-up" 
                className="group flex items-center gap-2 px-8 py-4 gradient-primary text-primary-foreground rounded-2xl font-semibold text-lg hover-lift"
              >
                Start for free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/auth/login" 
                className="px-8 py-4 bg-card text-foreground rounded-2xl font-semibold text-lg border border-border hover-lift"
              >
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything you need to stay productive
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple yet powerful features to help you manage your tasks efficiently
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle,
                title: "Task Management",
                description: "Create, edit, and organize tasks with status tracking, priorities, and due dates.",
                gradient: "gradient-primary",
                delay: "stagger-1"
              },
              {
                icon: Zap,
                title: "Quick Actions",
                description: "Update task status with a single click. Change priorities instantly.",
                gradient: "gradient-secondary",
                delay: "stagger-2"
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Your data is protected with row-level security. Only you can see your tasks.",
                gradient: "gradient-accent",
                delay: "stagger-3"
              }
            ].map((feature) => (
              <div 
                key={feature.title}
                className={`group p-8 bg-card rounded-2xl border border-border hover-lift animate-fade-in ${feature.delay}`}
              >
                <div className={`w-14 h-14 ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl gradient-primary p-12 text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-gradient" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to get started?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
                Join today and start organizing your tasks with style.
              </p>
              <Link 
                href="/auth/sign-up" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-card text-foreground rounded-2xl font-semibold text-lg hover-lift"
              >
                Create free account
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">TaskFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built with Next.js and Supabase
          </p>
        </div>
      </footer>
    </div>
  )
}
