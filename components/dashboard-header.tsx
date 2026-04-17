'use client'

import { Button } from '@/components/ui/button'
import { LogOut, Plus } from 'lucide-react'
import { signOut } from '@/app/dashboard/actions'
import { useRouter } from 'next/navigation'

interface DashboardHeaderProps {
  userEmail: string | undefined
  onCreateTask: () => void
}

export function DashboardHeader({ userEmail, onCreateTask }: DashboardHeaderProps) {
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push('/auth/login')
  }

  return (
    <header className="border-b">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold">TaskFlow</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            {userEmail}
          </span>
          <Button onClick={onCreateTask} size="sm">
            <Plus className="mr-2 h-4 w-4" />
            New Task
          </Button>
          <Button variant="ghost" size="icon" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            <span className="sr-only">Sign out</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
