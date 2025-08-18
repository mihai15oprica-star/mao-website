import { ReactNode } from 'react'

interface CheckItemProps {
  children: ReactNode
  className?: string
}

export default function CheckItem({ children, className = '' }: CheckItemProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-accent-from to-accent-to flex items-center justify-center">
        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </div>
      <span className="font-inter font-400 text-white/90">{children}</span>
    </div>
  )
}

