/*
 * @Author: liuyue
 * @Date: 2023-06-01 17:56:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 14:18:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select, Title } from '@/components'
import type { DatePickerProps, TimePickerProps } from 'antd'
import { DatePicker } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { useApi } from '@/hooks'
import styles from './index.module.less'

const typeMap = {
  day: '1',
  week: '2',
  month: '3',
  year: '4',
}

type PickerType = 'day' | 'week' | 'month' | 'year' | undefined

const { Option } = Select

const customWeekStartEndFormat: DatePickerProps['format'] = (value) =>
  `${dayjs(value).startOf('week').format('YYYY-MM-DD')} ~ ${dayjs(value)
    .endOf('week')
    .format('YYYY-MM-DD')}`

const formatMap = {
  day: 'YYYY-MM-DD',
  month: 'YYYY-MM',
  year: 'YYYY',
}

const PickerWithType = ({
  type,
  onChange,
  value,
}: {
  type: PickerType
  onChange: TimePickerProps['onChange'] | DatePickerProps['onChange']
  value?: any
}) => {
  return (
    <>
      {type === 'day' ? (
        <DatePicker
          onChange={onChange}
          style={{ width: 230 }}
          disabled={!type}
          value={value}
          allowClear={false}
        />
      ) : type === 'week' ? (
        <DatePicker
          format={customWeekStartEndFormat}
          picker="week"
          style={{ width: 230 }}
          onChange={onChange}
          value={value}
          allowClear={false}
        />
      ) : (
        <DatePicker
          picker={type}
          onChange={onChange}
          style={{ width: 230 }}
          disabled={!type}
          value={value}
          allowClear={false}
        />
      )}
    </>
  )
}

const Filter: React.FC<{ onFinish: (v: any) => void }> = ({ onFinish }) => {
  //项目
  const [projectId, setProjectId] = useState<any>()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //默认选择项目第一项
  useEffect(() => {
    if (projectOptions?.length) {
      setProjectId(projectOptions[0].value)
    }
  }, [projectOptions])

  const [timeType, setTimeType] = useState<PickerType>('day')
  const [timeValue, setTimeValue] = useState<any>()

  //初始化
  useEffect(() => {
    setTimeType('day')
    setTimeValue(dayjs())
  }, [])

  const onTimeTypeChange = useCallback((v) => {
    setTimeType(v)
    setTimeValue(dayjs())
  }, [])

  useEffect(() => {
    if (!timeType) return
    //周
    const startDate =
      timeType === 'week' ? dayjs(timeValue).startOf('week').format('YYYY-MM-DD') : undefined
    const endDate =
      timeType === 'week' ? dayjs(timeValue).endOf('week').format('YYYY-MM-DD') : undefined

    //日 年 月
    const statDay =
      timeType && timeType !== 'week' ? dayjs(timeValue)?.format(formatMap[timeType]) : undefined

    const params = {
      type: typeMap[timeType],
      startDate: timeType === 'week' ? startDate : timeType === 'day' ? statDay : undefined,
      endDate: timeType === 'week' ? endDate : timeType === 'day' ? statDay : undefined,
      yearDate: timeType === 'year' ? statDay : undefined,
      monthDate: timeType === 'month' ? statDay : undefined,
      projectId,
    }
    console.log(params)
    onFinish?.(params)
  }, [timeType, timeValue, onFinish, projectId])

  return (
    <div className={styles.filter}>
      <div className={styles.left}>
        <Title nameOnly={true} />
        <Select
          options={projectOptions}
          value={projectId}
          placeholder="请选择项目"
          style={{ width: 240 }}
          showSearch
          optionFilterProp="label"
          onChange={(v) => {
            setProjectId(v)
          }}
        />
      </div>

      <div className={styles.right}>
        <Select
          value={timeType}
          onChange={onTimeTypeChange}
          placeholder="请选择时间类型"
          style={{ width: 200 }}
        >
          <Option value="day">日</Option>
          <Option value="week">周</Option>
          <Option value="month">月</Option>
          <Option value="year">年</Option>
        </Select>

        <PickerWithType type={timeType} value={timeValue} onChange={setTimeValue} />
      </div>
    </div>
  )
}

export default Filter
