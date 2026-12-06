import Icon, { IconProps } from '../Icon'

export default function SortIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 6h10M3 12h7M3 18h4" />
      <path d="M18 5v14M15 16l3 3 3-3" />
    </Icon>
  )
}
