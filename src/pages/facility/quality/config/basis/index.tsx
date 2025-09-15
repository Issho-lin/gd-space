import { Tabs } from 'antd'
import Cfg from './cfg'
import WorkFlow from './workflow'
import { useLocation } from '@/hooks'
import { useEffect, useState } from 'react'
import Main from '@/layouts/main'
const QualityConfigBasis: React.FC = () => {
  const { query } = useLocation()

  const [active, setActive] = useState('cfg')
  useEffect(() => {
    if (query.active) {
      setActive(query.active)
    }
  }, [query.active])
  const items = [
    {
      key: 'cfg',
      label: '基础配置',
      children: <Cfg />,
    },
    {
      key: 'workflow',
      label: '流程处理人',
      children: <WorkFlow />,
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
export default QualityConfigBasis
