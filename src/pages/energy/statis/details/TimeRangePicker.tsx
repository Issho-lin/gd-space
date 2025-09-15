/*
 * @Author: linqibin
 * @Date: 2024-06-06 15:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-18 10:52:58
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select } from '@components'
import { Input, Space } from 'antd'
import { useMemo } from 'react'
import styles from './RangePicker.module.less'

interface IProps {
  value?: string[]
  onChange?: (v: any[]) => void
}

const count = 24

const TimeRangePicker: React.FC<IProps> = ({ value, onChange }) => {
  const hourList = useMemo(() => {
    return new Array(count).fill(0).map((_, index) => {
      const hour = String(index).padStart(2, '0')
      return {
        label: hour + '时',
        value: hour,
      }
    })
  }, [])

  const onChangeDate = (v: string, type: string) => {
    if (type === 'start') {
      if (value?.[1] && v > value[1]) onChange?.([value[1], v])
      else onChange?.([v, value?.[1]])
    } else {
      if (value?.[0] && v < value[0]) onChange?.([v, value[0]])
      else onChange?.([value?.[0], v])
    }
  }

  return (
    <Space.Compact className={styles.range_picker} style={{ width: 220 }}>
      <Select
        options={hourList}
        value={value?.[0]}
        onChange={(v) => onChangeDate(v, 'start')}
        placeholder="开始时间"
        variant="borderless"
        suffixIcon={null}
      />
      <Input
        readOnly
        value="~"
        variant="borderless"
        style={{ width: 50, textAlign: 'center', padding: 0 }}
      />
      <Select
        options={hourList}
        value={value?.[1]}
        onChange={(v) => onChangeDate(v, 'end')}
        placeholder="结束时间"
        variant="borderless"
        suffixIcon={null}
      />
    </Space.Compact>
  )
}
export default TimeRangePicker
