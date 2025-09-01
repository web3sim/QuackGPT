interface DuckLogoProps {
  className?: string
}

export default function DuckLogo({ className = "" }: DuckLogoProps) {
  return (
    <div className={`w-24 h-24 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Duck body */}
        <ellipse
          cx="50"
          cy="65"
          rx="25"
          ry="20"
          fill="#FFD700"
          stroke="#FFA500"
          strokeWidth="2"
        />
        
        {/* Duck head */}
        <circle
          cx="50"
          cy="35"
          r="18"
          fill="#FFD700"
          stroke="#FFA500"
          strokeWidth="2"
        />
        
        {/* Duck beak */}
        <path
          d="M32 35 L25 37 L32 39 Z"
          fill="#FF8C00"
          stroke="#FF6B00"
          strokeWidth="1"
        />
        
        {/* Duck eye */}
        <circle cx="45" cy="30" r="3" fill="#000" />
        <circle cx="46" cy="29" r="1" fill="#FFF" />
        
        {/* Wing */}
        <ellipse
          cx="55"
          cy="55"
          rx="8"
          ry="12"
          fill="#FFA500"
          stroke="#FF8C00"
          strokeWidth="1"
          transform="rotate(15 55 55)"
        />
        
        {/* Tail feathers */}
        <path
          d="M70 70 Q75 65 78 72 Q76 75 70 73 Z"
          fill="#FFA500"
          stroke="#FF8C00"
          strokeWidth="1"
        />
      </svg>
    </div>
  )
}
