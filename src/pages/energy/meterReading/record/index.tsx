import Main from '@/layouts/main'
import { Tabs } from 'antd'
import { useMemo, useState } from 'react'
import List from './list'
import { METER_TYPE } from '../plan/const'
import ProjectSelect from '../../common/project'

const MeterReadingRecord: React.FC = () => {
  const [projectId, setProjectId] = useState<number>()
  const items = useMemo(() => {
    return [
      {
        key: METER_TYPE.ELECTRICITY,
        label: '电表',
        children: <List meterType={METER_TYPE.ELECTRICITY} projectId={projectId} />,
      },
      {
        key: METER_TYPE.WATER,
        label: '水表',
        children: <List meterType={METER_TYPE.WATER} projectId={projectId} />,
      },
      {
        key: METER_TYPE.GAS,
        label: '气表',
        children: <List meterType={METER_TYPE.GAS} projectId={projectId} />,
      },
    ]
  }, [projectId])
  return (
    <Main>
      <Tabs
        items={items}
        tabBarExtraContent={<ProjectSelect value={projectId} onChange={setProjectId} />}
      />
    </Main>
  )
}
export default MeterReadingRecord
