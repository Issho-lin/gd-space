/*
 * @Author: liuyue
 * @Date: 2024-12-27 09:11:38
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-10 10:14:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { MenuProps } from 'antd'
import { Menu } from 'antd'
import { menuData } from './const'

type MenuItem = Required<MenuProps>['items'][number]

const items: MenuItem[] = menuData

const Tree: React.FC<{
  onFilter?: (v: string) => void
  selectedKeys: string[]
  setSelectedKeys: (v: string[]) => void
}> = ({ onFilter, selectedKeys, setSelectedKeys }) => {
  const onClick: MenuProps['onClick'] = (e) => {
    console.log('click ', e)
    onFilter?.(e.key)
    setSelectedKeys([e.key])
  }

  return (
    <Menu
      onClick={onClick}
      style={{ width: 250 }}
      defaultSelectedKeys={['home']}
      defaultOpenKeys={['cs']}
      mode="inline"
      items={items}
      selectedKeys={selectedKeys}
    />
  )
}

export default Tree
