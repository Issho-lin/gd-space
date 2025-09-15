import Main from '@/layouts/main'
import { Tabs } from 'antd'
import { useMemo } from 'react'
import Approver from './approver'

const MeterReadingConfig: React.FC = () => {
  const items = useMemo(() => {
    return [
      {
        key: '1',
        label: '审批人设置',
        children: <Approver />,
      },
    ]
  }, [])
  return (
    <Main>
      <Tabs items={items} activeKey="1" />
    </Main>
  )
}
export default MeterReadingConfig
