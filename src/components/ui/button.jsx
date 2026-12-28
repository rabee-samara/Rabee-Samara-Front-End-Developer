import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const styles = cva('inline-flex items-center justify-center gap-2 rounded-xl font-bold transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acc disabled:opacity-50 disabled:pointer-events-none cursor-pointer', {
  variants: {
    variant: {
      default: 'bg-acc text-on shadow-lg shadow-acc/30 hover:shadow-acc/50',
      outline: 'border border-mut/50 hover:border-acc hover:shadow-lg hover:shadow-acc/20',
    },
    size: { default: 'h-12 px-6', sm: 'h-10 px-3 text-sm' },
  },
  defaultVariants: { variant: 'default', size: 'default' },
})

export function Button({ href, variant, size, className, ...props }) {
  const Tag = href ? 'a' : 'button'
  return <Tag href={href} className={cn(styles({ variant, size }), className)} {...props} />
}
