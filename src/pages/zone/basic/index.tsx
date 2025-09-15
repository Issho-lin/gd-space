/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-22 10:00:30
 * @Description: 基础配置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Tabs } from 'antd'
import { useState } from 'react'
import Main from '@/layouts/main'
import ConferenceType from './ConferenceType'
import ConferenceDevice from './ConferenceDevice'
import ApproverSetting from './ApproverSetting'

const Configuration: React.FC = () => {
  const [active, setActive] = useState('type')

  const items = [
    {
      key: 'type',
      label: '会议室类型管理',
      children: <ConferenceType />,
    },
    {
      key: 'device',
      label: '会议室设备管理',
      children: <ConferenceDevice />,
    },
    {
      key: 'setting',
      label: '审批人设置',
      children: <ApproverSetting />,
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
