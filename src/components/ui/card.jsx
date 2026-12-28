import { cn } from '../../lib/utils'
export function Card({ className, ...props }) {
  return <div className={cn('rounded-2xl border border-line bg-bg/90 p-5 shadow-lg shadow-acc/10', className)} {...props} />
}
