/*
 * @Author: linqibin
 * @Date: 2022-04-28 15:45:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:47:34
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Select, SelectWithCache } from '@/components'
import type { RadioChangeEvent } from 'antd'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { DurationRadio } from '../statis/filter'
import { useApi } from '@/hooks'
import styles from './filter.module.less'
import { energyOptions } from './const'
// const moment = require('moment')

const Filter: React.FC<{
  setFilter: any
}> = ({ setFilter }) => {
  // const { useFetchProjectOptionsApi } = useApi('Common')
  // const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useBuildingShowManufactureApi } = useApi('BuildingConfig')
  const { fetchShowManufacture, projectOptions } = useBuildingShowManufactureApi()

  const [radio, setRadio] = useState(3)
  const [date, setDate] = useState(dayjs())
  const [projectId, setProjectId] = useState<number>()
  const [energyTypeId, setEnergyTypeId] = useState<number>(1)

  const format = useMemo(() => {
    return radio === 3 ? 'YYYY年MM月DD日' : radio === 2 ? 'YYYY年MM月' : 'YYYY年'
  }, [radio])

  const formatApi = useMemo(() => {
    return radio === 3 ? 'YYYY-MM-DD' : radio === 2 ? 'YYYY-MM' : 'YYYY'
  }, [radio])

  const onRadioChange = useCallback(({ target: { value } }: RadioChangeEvent) => {
    setRadio(value)
  }, [])

  useEffect(() => {
    fetchShowManufacture()
  }, [fetchShowManufacture])

  const filterInfo = useMemo(() => {
    return { energyTypeId, date: dayjs(date).format(formatApi), type: radio, projectId }
  }, [date, energyTypeId, formatApi, projectId, radio])

  useEffect(() => {
    setFilter({ ...filterInfo })
  }, [filterInfo, setFilter])

  const disabledDate = useCallback((current) => {
    // Can not select days before today and today
    return current && current > dayjs().endOf('day')
  }, [])

  return (
    <div className={styles.filter}>
      <SelectWithCache
        options={projectOptions}
        width={160}
        placeholder="选择项目"
        cacheKey="selectedCache-energyView"
        initValue={true}
        value={projectId}
        onChange={(v) => {
          setProjectId(v)
        }}
      />

      <Select
        style={{ width: 160, marginRight: 8, marginLeft: 8 }}
        options={energyOptions}
        value={energyTypeId}
        onChange={(v) => {
          setEnergyTypeId(v)
        }}
      />

      <DurationRadio onChange={onRadioChange} value={radio} />
      <DatePicker
        picker={radio === 3 ? 'date' : radio === 2 ? 'month' : 'year'}
        format={format}
        style={{ width: 160, marginLeft: 8 }}
        value={date}
        allowClear={false}
        onChange={(v) => {
          setDate(v as any)
        }}
        disabledDate={disabledDate}
      />
    </div>
  )
}
export default Filter
