import { ReactNode } from 'react'

interface SectionTitleProps {
  children: ReactNode
  subtitle?: ReactNode
  className?: string
  centered?: boolean
}

export default function SectionTitle({
  children,
  subtitle,
  className = '',
  centered = false,
}: SectionTitleProps) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      <h2 className="font-poppins font-800 text-3xl sm:text-4xl lg:text-5xl text-white mb-4">
        {children}
      </h2>
      {subtitle && (
        <p className="font-inter font-400 text-lg sm:text-xl text-white/80 max-w-3xl">
          {subtitle}
        </p>
      )}
    </div>
  )
}

