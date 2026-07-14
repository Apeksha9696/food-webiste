'use client';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { api } from '@/services/api';
import type { Project, Task, User } from '@/types';

const schema = z.object({
  title: z.string().min(1),
  status: z.enum(['backlog', 'todo', 'in_progress', 'done']),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  projectId: z.string().min(1),
  assignee: z.string().optional(),
  dueDate: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

export default function TasksPage() {
  const client = useQueryClient();
  const [selectedProjectId, setSelectedProjectId] = useState('');

  const { data: tasks = [] } = useQuery({
    queryKey: ['my-tasks'],
    queryFn: () =>
      api<{ assignedTasks: Task[] }>('/dashboard').then((d) => d.assignedTasks),
  });

  const { data: projects = [] } = useQuery({
    queryKey: ['projects'],
    queryFn: () => api<Project[]>('/projects'),
  });

  const { data: members = [] } = useQuery({
    queryKey: ['project-members', selectedProjectId],
    queryFn: () =>
      api<Project & { members: User[]; owner: User }>(`/projects/${selectedProjectId}`).then(
        (p) => {
          const all = Array.isArray(p.members) ? [...p.members] : [];
          if (p.owner && !all.find((m) => m._id === (p.owner as User)._id)) all.unshift(p.owner);
          return all;
        },
      ),
    enabled: !!selectedProjectId,
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { status: 'todo', priority: 'medium' },
  });

  const create = async (values: FormValues) => {
    try {
      await api(`/projects/${values.projectId}/tasks`, {
        method: 'POST',
        body: JSON.stringify({
          title: values.title,
          status: values.status,
          priority: values.priority,
          ...(values.assignee ? { assignee: values.assignee } : {}),
          ...(values.dueDate ? { dueDate: values.dueDate } : {}),
        }),
      });
      form.reset({ status: 'todo', priority: 'medium', projectId: values.projectId });
      await client.invalidateQueries({ queryKey: ['my-tasks'] });
      await client.invalidateQueries({ queryKey: ['dashboard'] });
    } catch (err) {
      form.setError('root', {
        message: err instanceof Error ? err.message : 'Unable to create task',
      });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-medium text-primary">Your queue</p>
        <h1 className="mt-1 text-3xl font-semibold">My tasks</h1>
      </div>

      <Card className="p-5">
        <h2 className="mb-4 font-semibold">Create &amp; assign task</h2>
        <form className="grid gap-3 md:grid-cols-2" onSubmit={form.handleSubmit(create)}>
          {/* Project */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Project *</label>
            <select
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...form.register('projectId')}
              onChange={(e) => {
                form.setValue('projectId', e.target.value);
                form.setValue('assignee', '');
                setSelectedProjectId(e.target.value);
              }}
            >
              <option value="">Select a project</option>
              {projects.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.key} — {p.name}
                </option>
              ))}
            </select>
            {form.formState.errors.projectId && (
              <p className="text-xs text-red-500">{form.formState.errors.projectId.message}</p>
            )}
          </div>

          {/* Title */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Title *</label>
            <Input placeholder="Task title" {...form.register('title')} />
            {form.formState.errors.title && (
              <p className="text-xs text-red-500">{form.formState.errors.title.message}</p>
            )}
          </div>

          {/* Status */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Status</label>
            <select
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...form.register('status')}
            >
              <option value="backlog">Backlog</option>
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          {/* Priority */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Priority</label>
            <select
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...form.register('priority')}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
          </div>

          {/* Assignee */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Assign to</label>
            <select
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              {...form.register('assignee')}
              disabled={!selectedProjectId}
            >
              <option value="">Unassigned</option>
              {members.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.name} ({m.email})
                </option>
              ))}
            </select>
          </div>

          {/* Due Date */}
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Due date</label>
            <Input type="date" {...form.register('dueDate')} />
          </div>

          <div className="md:col-span-2">
            <Button type="submit" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? 'Creating…' : 'Create task'}
            </Button>
            {form.formState.errors.root && (
              <p className="mt-2 text-sm text-red-600">{form.formState.errors.root.message}</p>
            )}
          </div>
        </form>
      </Card>

      <div className="space-y-3">
        <h2 className="font-semibold">Assigned to me</h2>
        {tasks.map((task) => (
          <Card key={task._id} className="flex items-center justify-between p-4">
            <div>
              <p className="font-medium">{task.title}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                {task.status.replace('_', ' ')} · {task.priority}
                {task.dueDate && ` · due ${new Date(task.dueDate).toLocaleDateString()}`}
              </p>
            </div>
            <span className="rounded bg-muted px-2 py-1 text-xs">{task.project?.key}</span>
          </Card>
        ))}
        {tasks.length === 0 && <p className="text-sm text-slate-500">Your task list is clear.</p>}
      </div>
    </div>
  );
}
