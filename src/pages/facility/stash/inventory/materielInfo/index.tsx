/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-29 18:46:19
 * @Description: 物料信息查询
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Tabs } from 'antd'
import { useState } from 'react'
import StockWarning from './stockWarning'
import ToBePaid from './toBePaid'
import Expire from './expire'
import DeadStock from './deadStock'
import Consuming from './consuming'
import WaitFor from './waitFor'
import Main from '@/layouts/main'

const MaterielInfo: React.FC = () => {
  const [active, setActive] = useState('stockWarning')

  const items = [
    {
      key: 'stockWarning',
      label: '库存预警',
      children: <StockWarning />,
    },
    {
      key: 'borrow',
      label: '待料列表',
      children: <WaitFor />,
    },
    {
      key: 'toBePaid',
      label: '待还物料',
      children: <ToBePaid />,
    },
    {
      key: 'in',
      label: '到期物料',
      children: <Expire />,
    },
    {
      key: 'out',
      label: '呆滞品列表',
      children: <DeadStock />,
    },
    {
      key: 'allot',
      label: '员工领用',
      children: <Consuming />,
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

export default MaterielInfo
