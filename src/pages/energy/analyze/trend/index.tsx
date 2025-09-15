/*
 * @Author: linqibin
 * @Date: 2024-12-31 10:29:36
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-06 18:01:12
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/withFixedLeft'
import Search from './search'
import LeftTree from '../../statis/details/left'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi } from '@hooks'
import { Table } from '@components'
import Chart from './chart'

const EnergyTrend: React.FC = () => {
  const { useEnergyTrendApi } = useApi('EnergyTrend')
  const { getEnergyTrend, dataSource, loading } = useEnergyTrendApi()

  const [projectId, setProjectId] = useState<number>()
  const [subItemId, setSubItemId] = useState<number>()
  // const [, setSubItemName] = useState<string>()
  // const [, setEnergyTypeName] = useState<string>()
  const [energyTypeId, setEnergyTypeId] = useState<number>()
  const [unit, setUnit] = useState('')
  const [timeDimension, setTimeDimension] = useState('DAY')
  const [timeSlot, setTimeSlot] = useState<string>()

  const onChangeSubItem = useCallback((id: number, _item: any, typeItem: any) => {
    setSubItemId(id)
    setUnit(typeItem?.extra)
    // setSubItemName(item?.title)
    // setEnergyTypeName(typeItem?.label)
    setEnergyTypeId(typeItem?.value)
  }, [])

  const onSearch = (v) => {
    console.log(v)
    setProjectId(v.projectId)
    setTimeDimension(v.timeDimension)
    setTimeSlot(v.timeSlot)
  }

  useEffect(() => {
    if (!energyTypeId || !subItemId || !timeSlot) {
      return
    }
    getEnergyTrend({
      energyTypeId,
      deviceModelSubId: subItemId,
      timeDimension: timeDimension.toLowerCase(),
      timeSlot,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [energyTypeId, subItemId, timeDimension, timeSlot])

  const columns = useMemo(() => {
    return [
      { key: 'energyTypeName', title: '能源类型' },
      { key: 'modelName', title: '模型名称' },
      { key: 'modelSubItemName', title: '分项名称' },
      {
        key: 'lastEnergy',
        title:
          (timeDimension === 'DAY'
            ? '昨天'
            : timeDimension === 'WEEK'
            ? '上周'
            : timeDimension === 'MONTH'
            ? '上月'
            : timeDimension === 'QUARTER'
            ? '上季度'
            : '去年') +
          '能耗' +
          `（${unit}）`,
      },
      {
        key: 'currEnergy',
        title:
          (timeDimension === 'DAY'
            ? '今天'
            : timeDimension === 'WEEK'
            ? '本周'
            : timeDimension === 'MONTH'
            ? '本月'
            : timeDimension === 'QUARTER'
            ? '本季度'
            : '今年') +
          '能耗' +
          `（${unit}）`,
      },
      {
        key: 'trendTime',
        title: '时间',
      },
    ]
  }, [timeDimension, unit])

  return (
    <Layout
      tree={<LeftTree projectId={projectId} onChange={onChangeSubItem} />}
      treeContainerStyle={{ width: 'unset', minWidth: '220px' }}
    >
      <Search onChange={onSearch} />
      <Chart data={!!subItemId ? dataSource : []} unit={unit} timeDimension={timeDimension} />
      <Table
        rowKey="trendTime"
        columns={columns}
        dataSource={!!subItemId ? dataSource : []}
        loading={loading}
        pagination={false}
      />
    </Layout>
  )
}
export default EnergyTrend
