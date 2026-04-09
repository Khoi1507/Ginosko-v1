import { TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn('w-full rounded-lg border border-border bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none ring-accent focus:ring-1', className)} {...props} />;
}
