/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 14:33:59
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tabs } from 'antd'
import { Button } from '@/components'
import Plan from './plan'
import Record from './record'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Main from '@/layouts/main'
import { useLocation } from '@/hooks'

const DetailPlan: React.FC = () => {
  const {
    query,
    state: { record },
  } = useLocation<{ active: string }>()

  const navigate = useNavigate()

  const [active, setActive] = useState('plan')
  const [defaultValues, setDefaultValues] = useState<any>()
  useEffect(() => {
    if (query.active) {
      setActive(query.active)
    }
  }, [query.active])
  useEffect(() => {
    setDefaultValues(record)
  }, [record])

  const items = [
    {
      key: 'plan',
      label: '计划详情',
      children: <Plan defaultValues={defaultValues} />,
    },
    {
      key: 'record',
      label: '调整记录',
      children: <Record defaultValues={defaultValues} />,
    },
  ]
  return (
    <Main>
      <Tabs
        activeKey={active}
        onChange={setActive}
        tabBarExtraContent={<Button onClick={() => navigate(-1)}>返回</Button>}
      >
        {items.map((item) => (
          <Tabs.TabPane key={item.key} tab={item.label}>
            {active === item.key && item.children}
          </Tabs.TabPane>
        ))}
      </Tabs>
    </Main>
  )
}
export default DetailPlan
