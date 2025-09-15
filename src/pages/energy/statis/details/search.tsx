/*
 * @Author: linqibin
 * @Date: 2024-06-06 15:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-05 15:51:42
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@components'
import type { FormInstance } from 'antd'
import { DatePicker } from 'antd'
import { REPORT_TYPE_ENUM, REPORT_TYPE_NAME_MAP } from './const'
import TimeRangePicker from './TimeRangePicker'
import DateRangePicker from './DateRangePicker'
import MonthRangePicker from './MonthRangePicker'
import { useState } from 'react'
import dayjs from 'dayjs'

interface IProps {
  type: string
  form: FormInstance
  onSearch?: () => void
  onReset?: () => void
}

const SearchForm: React.FC<IProps> = ({ type, form, onSearch, onReset }) => {
  const [month, setMonth] = useState(dayjs())

  const onPrev = () => {
    const dateTime = form.getFieldValue('dateTime')
    form.setFieldValue('dateTime', dayjs(dateTime).subtract(1, type as any))
    onSearch?.()
  }

  const onNext = () => {
    const dateTime = form.getFieldValue('dateTime')
    form.setFieldValue('dateTime', dayjs(dateTime).add(1, type as any))
    onSearch?.()
  }

  return (
    <Form layoutMode="inline" form={form}>
      {type === REPORT_TYPE_ENUM.DAY && (
        <>
          <Form.Item name="dateTime">
            <DatePicker style={{ width: 140 }} allowClear={false} />
          </Form.Item>
          <Form.Item name="timePeriod">
            <TimeRangePicker />
          </Form.Item>
        </>
      )}
      {type === REPORT_TYPE_ENUM.MONTH && (
        <>
          <Form.Item name="dateTime">
            <DatePicker
              onChange={setMonth as any}
              picker="month"
              style={{ width: 140 }}
              allowClear={false}
            />
          </Form.Item>
          <Form.Item name="timePeriod">
            <DateRangePicker month={dayjs(month).format('YYYY-MM')} />
          </Form.Item>
        </>
      )}
      {type === REPORT_TYPE_ENUM.YEAR && (
        <>
          <Form.Item name="dateTime">
            <DatePicker picker="year" style={{ width: 140 }} allowClear={false} />
          </Form.Item>
          <Form.Item name="timePeriod">
            <MonthRangePicker />
          </Form.Item>
        </>
      )}
      <ButtonSeries showCount={4}>
        <Button type="primary" onClick={onPrev}>
          上一{REPORT_TYPE_NAME_MAP.get(type as any)}
        </Button>
        <Button type="primary" onClick={onNext}>
          下一{REPORT_TYPE_NAME_MAP.get(type as any)}
        </Button>
        <Button type="primary" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
