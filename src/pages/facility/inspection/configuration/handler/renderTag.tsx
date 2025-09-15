import { Icon } from '@/components'
import { Tag } from 'antd'
const RoleTag: React.FC<{ name: string }> = ({ name }) => (
  <Tag icon={<Icon size={12} name={'post2'} />} color="blue">
    {name}
  </Tag>
)
const StaffTag: React.FC<{ name: string }> = ({ name }) => (
  <Tag icon={<Icon size={12} name={'user2'} />} color="blue">
    {name}
  </Tag>
)
const RenderTag = (data: { name: string; type: string }[]) => {
  return data.map((item) => {
    if (item.type === 'role') return <RoleTag key={item.name} name={item.name} />
    if (item.type === 'employee') return <StaffTag key={item.name} name={item.name} />
  })
}
export default RenderTag
