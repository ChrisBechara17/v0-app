'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { TaskStatus, TaskPriority } from '@/lib/types'

export async function createTask(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const status = formData.get('status') as TaskStatus
  const priority = formData.get('priority') as TaskPriority
  const dueDate = formData.get('due_date') as string

  const { error } = await supabase.from('tasks').insert({
    user_id: user.id,
    title,
    description: description || null,
    status,
    priority,
    due_date: dueDate || null,
  })

  if (error) throw new Error(error.message)
  revalidatePath('/dashboard')
}

export async function updateTask(taskId: string, formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const status = formData.get('status') as TaskStatus
  const priority = formData.get('priority') as TaskPriority
  const dueDate = formData.get('due_date') as string

  const { error } = await supabase
    .from('tasks')
    .update({
      title,
      description: description || null,
      status,
      priority,
      due_date: dueDate || null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', taskId)
    .eq('user_id', user.id)

  if (error) throw new Error(error.message)
  revalidatePath('/dashboard')
}

export async function deleteTask(taskId: string) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', taskId)
    .eq('user_id', user.id)

  if (error) throw new Error(error.message)
  revalidatePath('/dashboard')
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  revalidatePath('/', 'layout')
}
