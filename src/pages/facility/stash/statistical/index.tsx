/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 09:22:47
 * @Description: 统计报表
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useState } from 'react'
import InStorage from './inStorage/index'
import OutStorage from './outStorage/index'
import Expend from './expend/index'
import Transaction from './transaction/index'
import { Tabs } from 'antd'
import Main from '@/layouts/main'
const Statistical: React.FC = () => {
  const [active, setActive] = useState('instorage')
  const items = [
    {
      key: 'instorage',
      label: '入库明细表',
      children: <InStorage />,
    },
    {
      key: 'outstorage',
      label: '出库明细表',
      children: <OutStorage />,
    },
    {
      key: 'expend',
      label: '工单消耗明细表',
      children: <Expend />,
    },
    {
      key: 'search',
      label: '物料交易查询',
      children: <Transaction />,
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

export default Statistical
