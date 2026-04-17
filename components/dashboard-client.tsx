'use client'

import { useState } from 'react'
import { DashboardHeader } from './dashboard-header'
import { TaskTable } from './task-table'
import { TaskForm } from './task-form'
import { createTask } from '@/app/dashboard/actions'
import type { Task } from '@/lib/types'

interface DashboardClientProps {
  tasks: Task[]
  userEmail: string | undefined
}

export function DashboardClient({ tasks, userEmail }: DashboardClientProps) {
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false)

  const handleCreate = async (formData: FormData) => {
    await createTask(formData)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <DashboardHeader
        userEmail={userEmail}
        onCreateTask={() => setIsCreateFormOpen(true)}
      />
      <main className="flex-1 mx-auto w-full max-w-5xl px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-balance">Your Tasks</h2>
          <p className="text-muted-foreground">Manage and organize your tasks</p>
        </div>
        <TaskTable tasks={tasks} />
      </main>

      <TaskForm
        open={isCreateFormOpen}
        onOpenChange={setIsCreateFormOpen}
        onSubmit={handleCreate}
      />
    </div>
  )
}
