/*
 * @Author: linqibin
 * @Date: 2024-12-31 10:29:36
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-13 10:53:58
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from '@components'
import { DatePicker, Space, TimePicker } from 'antd'
import { TIME_DIMENSION_OPTIONS } from './const'
import { useEffect, useState } from 'react'
import dayjs from 'dayjs'

interface SearchProps {
  dataType: OptionsType[]
  onChange?: (v: any) => void
}

const Search: React.FC<SearchProps> = ({ dataType, onChange }) => {
  const [timeDimension, setTimeDimension] = useState('HOUR')
  const [businessCode, setBusinessCode] = useState<string>()
  const [dateTime, setDateTime] = useState<any>([dayjs('00:00', 'HH:mm'), dayjs('23:00', 'HH:mm')])

  useEffect(() => {
    if (dataType.length) {
      setBusinessCode(dataType[0].value)
    }
  }, [dataType])

  const onChangeDimension = (v: string) => {
    if (v === 'HOUR') {
      setDateTime([dayjs('00:00', 'HH:mm'), dayjs('23:00', 'HH:mm')])
    } else if (v === 'DAY') {
      setDateTime([dayjs().subtract(6, 'day'), dayjs()])
    } else {
      setDateTime(dayjs())
    }
    setTimeDimension(v)
  }

  useEffect(() => {
    console.log(dateTime)
    // let start = '',
    //   end = ''
    // if (timeDimension === 'MONTH') {
    //   start = dayjs(dateTime).startOf('month').format('YYYY-MM-DD')
    //   end = dayjs(dateTime).endOf('month').format('YYYY-MM-DD')
    // } else if (timeDimension === 'YEAR') {
    //   start = dayjs(dateTime).startOf('year').format('YYYY-MM-DD')
    //   end = dayjs(dateTime).endOf('year').format('YYYY-MM-DD')
    // }
    onChange?.({
      timeDimension,
      businessCode,
      timePeriod:
        timeDimension === 'HOUR'
          ? dateTime.map((item) => dayjs(item).format('HH:mm')).join('~')
          : timeDimension === 'DAY'
          ? dateTime.map((item) => dayjs(item).format('YYYY-MM-DD')).join('~')
          : timeDimension === 'MONTH'
          ? dayjs(dateTime).format('YYYY-MM')
          : dayjs(dateTime).format('YYYY'),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [businessCode, timeDimension, dateTime])

  return (
    <Space style={{ padding: '32px 0' }}>
      <Select
        placeholder="数据类型"
        style={{ width: 220 }}
        options={dataType}
        value={businessCode}
        onChange={setBusinessCode}
        allowClear={false}
      />
      <Select
        placeholder="时间维度"
        style={{ width: 120 }}
        options={TIME_DIMENSION_OPTIONS}
        value={timeDimension}
        onChange={onChangeDimension}
        allowClear={false}
      />
      {timeDimension === 'HOUR' ? (
        <TimePicker.RangePicker
          showSecond={false}
          format="HH:mm"
          value={dateTime}
          onChange={setDateTime}
          allowClear={false}
        />
      ) : timeDimension === 'DAY' ? (
        <DatePicker.RangePicker allowClear={false} value={dateTime} onChange={setDateTime} />
      ) : timeDimension === 'MONTH' ? (
        <DatePicker.MonthPicker allowClear={false} value={dateTime} onChange={setDateTime} />
      ) : (
        <DatePicker.YearPicker allowClear={false} value={dateTime} onChange={setDateTime} />
      )}
    </Space>
  )
}
export default Search
