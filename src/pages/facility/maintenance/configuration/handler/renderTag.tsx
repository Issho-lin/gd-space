/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 09:22:04
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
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
