/**
 * Wraps content in a card that lights up under the pointer.
 * Falls back to a plain card when the device has no fine pointer.
 */
export default function Spotlight({ as: Tag = 'div', className = '', children, ...rest }) {
  const onMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <Tag onMouseMove={onMouseMove} className={`spotlight ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
