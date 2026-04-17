import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ListTodo, Calendar } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <h1 className="text-xl font-semibold">TaskFlow</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 py-24 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Organize your work,
            <br />
            simplify your life.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
            TaskFlow helps you manage tasks with clarity. Create, organize, and track your progress with a clean, intuitive interface.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/auth/sign-up">Get Started</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </section>

        <section className="border-t bg-muted/50">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <ListTodo className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">Task Management</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Create, edit, and delete tasks with ease. Keep everything organized in one place.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">Status Tracking</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Track progress with status and priority levels. Know what needs attention.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Calendar className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold">Due Dates</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Set due dates to stay on schedule. Never miss a deadline again.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-5xl px-4 py-6 text-center text-sm text-muted-foreground">
          TaskFlow - Simple Task Management
        </div>
      </footer>
    </div>
  )
}
