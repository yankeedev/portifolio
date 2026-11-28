import { profile } from '../data'
import { DownloadIcon } from './Icons'

interface CVButtonProps {
  variant?: 'primary' | 'secondary' | 'light'
  compact?: boolean
}

export default function CVButton({ variant = 'secondary', compact = false }: CVButtonProps) {
  return (
    <a
      className={`button button--${variant} cv-button${compact ? ' cv-button--compact' : ''}`}
      href={profile.cvUrl}
      download={profile.cvFileName}
      aria-label="Download Emery Barame's CV as a PDF"
    >
      <DownloadIcon className="button-icon" />
      <span>Download CV</span>
    </a>
  )
}
