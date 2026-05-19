import hilLogo from '../assets/hil-logo.svg'

export function HilLogo({ className = '', size = 36, ...props }) {
  return (
    <img
      src={hilLogo}
      alt=""
      width={size}
      height={size}
      className={className}
      decoding="async"
      draggable={false}
      {...props}
    />
  )
}
