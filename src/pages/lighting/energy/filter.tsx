/*
 * @Author: liuyue
 * @Date: 2023-06-01 17:56:09
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-09 11:00:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from '@/components'
import type { DatePickerProps, TimePickerProps } from 'antd'
import { DatePicker } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import dayjs from 'dayjs'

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

const Filter: React.FC<{ type: string; onFinish: (v: any) => void }> = ({ type, onFinish }) => {
  const [statType, setStatType] = useState<string>('0')
  const [statTypeShow, setStatTypeShow] = useState<boolean>(false)
  const [onlyYear, setOnlyYear] = useState<boolean>(false)
  const [timeType, setTimeType] = useState<PickerType>()
  const [timeValue, setTimeValue] = useState<any>()
  const [timeRange, setTimeRange] = useState<any>()

  //初始化
  useEffect(() => {
    if (type === 'trend') {
      setStatTypeShow(true)
      setStatType('0')
      setTimeType('day')
      //默认为昨天
      setTimeValue(dayjs().subtract(1, 'day'))
    }
    if (type === 'year') {
      setOnlyYear(true)

      setTimeType('year')
      setTimeValue(dayjs())
    }
    if (type === 'month') {
      setTimeType('day')
      setTimeValue(dayjs().subtract(1, 'day'))
    }
  }, [type])

  const onStatTypeChange = useCallback((v) => {
    setStatType(v)
    if (v === '0') {
      setTimeType('day')
      setTimeValue(dayjs().subtract(1, 'day'))
      setTimeRange(undefined)
    }
    if (v === '1') {
      setTimeType(undefined)
      setTimeValue(undefined)
      //设置timeRange为最近一周
      setTimeRange([dayjs().subtract(7, 'day'), dayjs()])
    }
  }, [])

  const onTimeTypeChange = useCallback((v) => {
    setTimeType(v)
    setTimeValue(dayjs().subtract(1, 'day'))
  }, [])

  useEffect(() => {
    //自定义时间
    const startTime = timeRange ? dayjs(timeRange?.[0])?.format('YYYY-MM-DD') : undefined
    const endTime = timeRange ? dayjs(timeRange?.[1])?.format('YYYY-MM-DD') : undefined

    //周
    const statStartDay =
      timeType === 'week' ? dayjs(timeValue).startOf('week').format('YYYY-MM-DD') : undefined
    const statEndDay =
      timeType === 'week' ? dayjs(timeValue).endOf('week').format('YYYY-MM-DD') : undefined

    //日 年 月
    const statDay =
      timeType && timeType !== 'week' ? dayjs(timeValue)?.format(formatMap[timeType]) : undefined

    const params = {
      type,
      statType,
      timeType,
      statDay,
      startTime,
      endTime,
      statStartDay,
      statEndDay,
    }
    console.log(params)
    onFinish?.(params)
  }, [type, statType, timeType, timeValue, timeRange, onFinish])

  return (
    <>
      {statTypeShow && (
        <Select
          value={statType}
          onChange={onStatTypeChange}
          placeholder="请选择筛选方式"
          style={{ width: 200 }}
          allowClear={false}
        >
          <Option value="0">默认</Option>
          <Option value="1">自定义</Option>
        </Select>
      )}
      {statType === '0' && (
        <>
          {!onlyYear && (
            <Select
              value={timeType}
              onChange={onTimeTypeChange}
              placeholder="请选择时间类型"
              style={{ width: 200 }}
              allowClear={false}
            >
              <Option value="day">日</Option>
              <Option value="week">周</Option>
              <Option value="month">月</Option>
              <Option value="year">年</Option>
            </Select>
          )}
          <PickerWithType type={timeType} value={timeValue} onChange={setTimeValue} />
        </>
      )}
      {statType === '1' && (
        <DatePicker.RangePicker
          style={{ width: 300 }}
          placeholder={['请输入开始时间', '请输入结束时间']}
          bordered={false}
          onChange={setTimeRange}
          value={timeRange}
          allowClear={false}
        />
      )}
    </>
  )
}

export default Filter
