import { Link } from 'react-router-dom'
import logoImg from '../../assets/logo/logo.png'

function Logo({ showText = false, className = '' }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label="AP Store home"
    >
      <img 
        src={logoImg} 
        alt="AP Store" 
        className="h-10 w-auto"
      />
      {showText && (
        <span className="text-lg font-extrabold tracking-tight text-navy-950">
          AP <span className="text-accent-500">Store</span>
        </span>
      )}
    </Link>
  )
}

export default Logo
