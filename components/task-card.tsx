'use client'

import { useState } from 'react'
import { Edit2, Trash2, Calendar, Flag, MoreVertical } from 'lucide-react'
import type { Task } from '@/lib/types'

interface TaskCardProps {
  task: Task
  index: number
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

export function TaskCard({ task, index, onEdit, onDelete }: TaskCardProps) {
  const [showMenu, setShowMenu] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const statusConfig = {
    todo: { label: 'To Do', bg: 'bg-status-todo/15', text: 'text-status-todo', dot: 'bg-status-todo' },
    in_progress: { label: 'In Progress', bg: 'bg-status-progress/15', text: 'text-status-progress', dot: 'bg-status-progress' },
    done: { label: 'Done', bg: 'bg-status-done/15', text: 'text-status-done', dot: 'bg-status-done' },
  }

  const priorityConfig = {
    low: { label: 'Low', bg: 'bg-priority-low/15', text: 'text-priority-low' },
    medium: { label: 'Medium', bg: 'bg-priority-medium/15', text: 'text-priority-medium' },
    high: { label: 'High', bg: 'bg-priority-high/15', text: 'text-priority-high' },
  }

  const status = statusConfig[task.status]
  const priority = priorityConfig[task.priority]

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return null
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const handleDelete = async () => {
    setDeleting(true)
    await onDelete(task.id)
  }

  return (
    <div 
      className={`group relative bg-card border border-border rounded-2xl p-5 hover-lift animate-fade-in opacity-0`}
      style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
    >
      {/* Status indicator line */}
      <div className={`absolute top-0 left-6 right-6 h-1 ${status.dot} rounded-b-full opacity-60`} />
      
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Title */}
          <h3 className={`font-semibold text-foreground mb-2 ${task.status === 'done' ? 'line-through opacity-60' : ''}`}>
            {task.title}
          </h3>
          
          {/* Description */}
          {task.description && (
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {task.description}
            </p>
          )}
          
          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Status badge */}
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${status.bg} ${status.text} rounded-lg text-xs font-medium`}>
              <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
              {status.label}
            </span>
            
            {/* Priority badge */}
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 ${priority.bg} ${priority.text} rounded-lg text-xs font-medium`}>
              <Flag className="w-3 h-3" />
              {priority.label}
            </span>
            
            {/* Due date */}
            {task.due_date && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-muted text-muted-foreground rounded-lg text-xs font-medium">
                <Calendar className="w-3 h-3" />
                {formatDate(task.due_date)}
              </span>
            )}
          </div>
        </div>

        {/* Actions menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all opacity-0 group-hover:opacity-100"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
          
          {showMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowMenu(false)} 
              />
              <div className="absolute right-0 top-full mt-1 z-20 w-36 bg-card border border-border rounded-xl shadow-lg overflow-hidden animate-scale-in">
                <button
                  onClick={() => {
                    setShowMenu(false)
                    onEdit(task)
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-muted transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => {
                    setShowMenu(false)
                    handleDelete()
                  }}
                  disabled={deleting}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                  {deleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
