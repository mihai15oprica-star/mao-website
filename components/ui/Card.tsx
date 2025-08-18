import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  gradient?: boolean
  glass?: boolean
}

export default function Card({
  children,
  className = '',
  gradient = false,
  glass = true,
}: CardProps) {
  const baseClasses = 'rounded-xl p-6 transition-all duration-300 hover:scale-[1.02]'
  
  if (gradient) {
    return (
      <div className={`gradient-border ${baseClasses} ${className}`}>
        <div className="p-6">
          {children}
        </div>
      </div>
    )
  }
  
  const glassClasses = glass ? 'glass-card' : 'bg-white/5 border border-white/10'
  
  return (
    <div className={`${baseClasses} ${glassClasses} ${className}`}>
      {children}
    </div>
  )
}

