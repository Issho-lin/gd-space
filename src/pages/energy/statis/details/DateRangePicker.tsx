import { Select } from '@components'
import { Input, Space } from 'antd'
import dayjs from 'dayjs'
import { useMemo } from 'react'
import styles from './RangePicker.module.less'

interface IProps {
  month?: string
  value?: string[]
  onChange?: (v: any[]) => void
}

const DateRangePicker: React.FC<IProps> = ({ month, value, onChange }) => {
  const count = useMemo(() => {
    return dayjs(month).daysInMonth()
  }, [month])

  const dateList = useMemo(() => {
    return new Array(count).fill(0).map((_, index) => {
      const date = String(index + 1).padStart(2, '0')
      return {
        label: date + '日',
        value: date,
      }
    })
  }, [count])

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
        options={dateList}
        value={value?.[0]}
        onChange={(v) => onChangeDate(v, 'start')}
        placeholder="开始日期"
        variant="borderless"
        suffixIcon={null}
      />
      <Input
        readOnly
        variant="borderless"
        value="~"
        style={{ width: 50, textAlign: 'center', padding: 0 }}
      />
      <Select
        options={dateList}
        value={value?.[1]}
        onChange={(v) => onChangeDate(v, 'end')}
        placeholder="结束日期"
        variant="borderless"
        suffixIcon={null}
      />
    </Space.Compact>
  )
}
export default DateRangePicker
