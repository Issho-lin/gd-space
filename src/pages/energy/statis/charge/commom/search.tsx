/*
 * @Author: linqibin
 * @Date: 2024-12-31 10:29:36
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-13 10:53:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from '@components'
import { DatePicker, Space } from 'antd'
import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { TIME_DIMENSION_OPTIONS } from './const'
import { RangePickerProps } from 'antd/es/date-picker'

interface SearchProps {
  onChange?: (v: any) => void
}

const Search: React.FC<SearchProps> = ({ onChange }) => {
  const [timeDimension, setTimeDimension] = useState('DAY')

  const [dateTime, setDateTime] = useState<any>([dayjs().subtract(6, 'day'), dayjs()])

  const onChangeDimension = (v: string) => {
    if (v === 'DAY') {
      setDateTime([dayjs().subtract(6, 'day'), dayjs()])
    } else {
      setDateTime(dayjs())
    }
    setTimeDimension(v)
  }

  useEffect(() => {
    console.log(dateTime)

    onChange?.({
      timeDimension,
      timePeriod:
        timeDimension === 'DAY'
          ? dateTime.map((item) => dayjs(item).format('YYYY-MM-DD')).join('~')
          : timeDimension === 'MONTH'
          ? dayjs(dateTime).format('YYYY-MM')
          : dayjs(dateTime).format('YYYY'),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeDimension, dateTime])

  const disabledDate: RangePickerProps['disabledDate'] = (current) => {
    return current && current > dayjs().endOf('day')
  }

  return (
    <Space>
      <Select
        placeholder="时间维度"
        style={{ width: 120 }}
        options={TIME_DIMENSION_OPTIONS}
        value={timeDimension}
        onChange={onChangeDimension}
        allowClear={false}
      />
      {timeDimension === 'DAY' ? (
        <DatePicker.RangePicker
          allowClear={false}
          value={dateTime}
          onChange={setDateTime}
          disabledDate={disabledDate}
        />
      ) : timeDimension === 'MONTH' ? (
        <DatePicker.MonthPicker allowClear={false} value={dateTime} onChange={setDateTime} />
      ) : (
        <DatePicker.YearPicker allowClear={false} value={dateTime} onChange={setDateTime} />
      )}
    </Space>
  )
}
export default Search
