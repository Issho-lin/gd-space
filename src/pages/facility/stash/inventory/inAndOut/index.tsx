/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-29 18:17:25
 * @Description: 出入库管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Tabs } from 'antd'
import { useEffect, useState } from 'react'
import InStorage from './inStorage/index'
import OutStorage from './outStorage/index'
import Repair from './repair/index'
import Borrow from './borrow'
import Subscribe from './subscribe'
import Allot from './allot'
import Scrap from './scrap'
import { useLocation } from '@/hooks'
import Main from '@/layouts/main'

const InAndOut: React.FC = () => {
  const { query } = useLocation()

  const [active, setActive] = useState('repair')

  useEffect(() => {
    if (query.active) {
      setActive(query.active)
    }
  }, [query.active])

  const items = [
    {
      key: 'repair',
      label: '维修领用',
      children: <Repair />,
    },
    {
      key: 'borrow',
      label: '物品借用',
      children: <Borrow />,
    },
    {
      key: 'subscribe',
      label: '申购记录',
      children: <Subscribe />,
    },
    {
      key: 'in',
      label: '入库管理',
      children: <InStorage />,
    },
    {
      key: 'out',
      label: '出库管理',
      children: <OutStorage />,
    },
    {
      key: 'allot',
      label: '调拨管理',
      children: <Allot />,
    },
    {
      key: 'scrap',
      label: '物品报废',
      children: <Scrap />,
    },
  ]

  return (
    <Main>
      <Tabs activeKey={active} onChange={setActive}>
        {items.map((item) => (
          <Tabs.TabPane key={item.key} tab={item.label}>
            {active === item.key && item.children}
          </Tabs.TabPane>
        ))}
      </Tabs>
    </Main>
  )
}

export default InAndOut
