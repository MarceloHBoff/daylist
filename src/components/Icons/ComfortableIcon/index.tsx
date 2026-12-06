import Icon, { IconProps } from '../Icon'

export default function ComfortableIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3" y="3" width="18" height="7.5" rx="2" />
      <rect x="3" y="13.5" width="18" height="7.5" rx="2" />
    </Icon>
  )
}
