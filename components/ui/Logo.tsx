'use client'

interface LogoProps {
  showText?: boolean
  className?: string
}

export default function Logo({ showText = true, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Logo Icon */}
      <div className="w-8 h-8 bg-gradient-to-br from-accent-from via-accent-via to-accent-to rounded-lg flex items-center justify-center">
        <span className="text-white font-poppins font-700 text-sm">M</span>
      </div>
      
      {/* Logo Text */}
      {showText && (
        <span className="font-poppins font-700 text-xl text-white">
          MAO
        </span>
      )}
    </div>
  )
}



