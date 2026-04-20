'use client'

import { useState } from 'react'
import { Plus, ListTodo, Clock, CheckCircle2, Inbox } from 'lucide-react'
import { TaskCard } from './task-card'
import { TaskForm } from './task-form'
import { createTask, updateTask, deleteTask } from '@/app/dashboard/actions'
import type { Task, TaskFormData } from '@/lib/types'

interface DashboardClientProps {
  initialTasks: Task[]
}

export function DashboardClient({ initialTasks }: DashboardClientProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [filter, setFilter] = useState<'all' | 'todo' | 'in_progress' | 'done'>('all')

  const handleCreateTask = async (data: TaskFormData) => {
    const result = await createTask(data)
    if (!result.error) {
      // Optimistically add the task
      const newTask: Task = {
        id: crypto.randomUUID(),
        user_id: '',
        ...data,
        description: data.description || null,
        due_date: data.due_date || null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      setTasks(prev => [newTask, ...prev])
    }
  }

  const handleUpdateTask = async (data: TaskFormData) => {
    if (!editingTask) return
    const result = await updateTask(editingTask.id, data)
    if (!result.error) {
      setTasks(prev =>
        prev.map(t =>
          t.id === editingTask.id
            ? { ...t, ...data, updated_at: new Date().toISOString() }
            : t
        )
      )
    }
    setEditingTask(null)
  }

  const handleDeleteTask = async (taskId: string) => {
    const result = await deleteTask(taskId)
    if (!result.error) {
      setTasks(prev => prev.filter(t => t.id !== taskId))
    }
  }

  const filteredTasks = filter === 'all' 
    ? tasks 
    : tasks.filter(t => t.status === filter)

  const stats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  }

  const filterButtons = [
    { key: 'all' as const, label: 'All', count: stats.total, icon: Inbox },
    { key: 'todo' as const, label: 'To Do', count: stats.todo, icon: ListTodo },
    { key: 'in_progress' as const, label: 'In Progress', count: stats.inProgress, icon: Clock },
    { key: 'done' as const, label: 'Done', count: stats.done, icon: CheckCircle2 },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Tasks', value: stats.total, gradient: 'gradient-primary', delay: 'stagger-1' },
          { label: 'To Do', value: stats.todo, gradient: 'bg-status-todo', delay: 'stagger-2' },
          { label: 'In Progress', value: stats.inProgress, gradient: 'bg-status-progress', delay: 'stagger-3' },
          { label: 'Completed', value: stats.done, gradient: 'bg-status-done', delay: 'stagger-4' },
        ].map((stat) => (
          <div 
            key={stat.label}
            className={`relative overflow-hidden bg-card border border-border rounded-2xl p-5 hover-lift animate-fade-in opacity-0 ${stat.delay}`}
            style={{ animationFillMode: 'forwards' }}
          >
            <div className={`absolute top-0 right-0 w-20 h-20 ${stat.gradient} opacity-10 rounded-full blur-2xl`} />
            <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-1">Your Tasks</h1>
          <p className="text-muted-foreground">Manage and organize your work</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="group inline-flex items-center gap-2 px-5 py-3 gradient-primary text-primary-foreground rounded-xl font-medium hover-lift"
        >
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          New Task
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6 p-1.5 bg-muted rounded-xl w-fit">
        {filterButtons.map((btn) => (
          <button
            key={btn.key}
            onClick={() => setFilter(btn.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === btn.key
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <btn.icon className="w-4 h-4" />
            {btn.label}
            <span className={`px-1.5 py-0.5 rounded-md text-xs ${
              filter === btn.key ? 'bg-primary/10 text-primary' : 'bg-muted-foreground/10'
            }`}>
              {btn.count}
            </span>
          </button>
        ))}
      </div>

      {/* Tasks Grid */}
      {filteredTasks.length === 0 ? (
        <div className="text-center py-16 animate-fade-in">
          <div className="w-20 h-20 mx-auto mb-6 gradient-primary/10 rounded-full flex items-center justify-center">
            <Inbox className="w-10 h-10 text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {filter === 'all' ? 'No tasks yet' : `No ${filter.replace('_', ' ')} tasks`}
          </h3>
          <p className="text-muted-foreground mb-6">
            {filter === 'all' 
              ? 'Create your first task to get started' 
              : 'Tasks with this status will appear here'}
          </p>
          {filter === 'all' && (
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-5 py-3 gradient-primary text-primary-foreground rounded-xl font-medium hover-lift"
            >
              <Plus className="w-5 h-5" />
              Create Task
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredTasks.map((task, index) => (
            <TaskCard
              key={task.id}
              task={task}
              index={index}
              onEdit={setEditingTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </div>
      )}

      {/* Task Form Modal */}
      {(showForm || editingTask) && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onClose={() => {
            setShowForm(false)
            setEditingTask(null)
          }}
        />
      )}
    </div>
  )
}
