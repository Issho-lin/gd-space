/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 09:33:11
 * @Description: 基础配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Tabs } from 'antd'
import { useState } from 'react'
import StashManage from './stashManage'
import BasicManage from './basicMange'
import Unit from './unit'
import StashClassify from './classify'
import Materiel from './materiel'
import Main from '@/layouts/main'

const Configuration: React.FC = () => {
  const [active, setActive] = useState('stash')

  const items = [
    {
      key: 'stash',
      label: '仓库管理',
      children: <StashManage />,
    },
    {
      key: 'basic',
      label: '基础设置',
      children: <BasicManage />,
    },
    {
      key: 'classify',
      label: '分类设置',
      children: <StashClassify />,
    },
    {
      key: 'unit',
      label: '计量单位',
      children: <Unit />,
    },
    {
      key: 'materiel',
      label: '物料信息',
      children: <Materiel />,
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

export default Configuration
