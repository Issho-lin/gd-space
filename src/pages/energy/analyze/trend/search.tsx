import { Select } from '@components'
import { DatePicker, Space } from 'antd'
import { TIME_DIMENSION_OPTIONS } from './const'
import type { CSSProperties } from 'react'
import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { useProjectStore } from '@store/projects'

interface SearchProps {
  onChange?: (v: any) => void
  timeDimensionOptions?: typeof TIME_DIMENSION_OPTIONS
  style?: CSSProperties
}

const Search: React.FC<SearchProps> = ({
  onChange,
  timeDimensionOptions = TIME_DIMENSION_OPTIONS,
  style,
}) => {
  const [timeDimension, setTimeDimension] = useState(timeDimensionOptions[0].value)
  const [projectId, setProjectId] = useState<number>()
  const [dateTime, setDateTime] = useState<any>(dayjs())

  const projectList = useProjectStore((state) => state.projectList)

  useEffect(() => {
    if (projectList.length) {
      setProjectId(projectList[0].value)
    }
  }, [projectList])

  const onChangeDimension = (v: string) => {
    setDateTime(dayjs())
    setTimeDimension(v)
  }

  useEffect(() => {
    onChange?.({
      timeDimension,
      projectId,
      timeSlot:
        timeDimension === 'DAY'
          ? dayjs(dateTime).format('YYYY-MM-DD')
          : timeDimension === 'WEEK'
          ? `${dayjs(dateTime).weekYear()}-${dayjs(dateTime).week()}`
          : timeDimension === 'MONTH'
          ? dayjs(dateTime).format('YYYY-MM')
          : timeDimension === 'QUARTER'
          ? `${dayjs(dateTime).get('year')}-Q${dayjs(dateTime).quarter()}`
          : dayjs(dateTime).get('year'),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, timeDimension, dateTime])

  useEffect(() => {
    console.log(dateTime)
  }, [dateTime])

  return (
    <Space style={{ padding: '32px 0', ...style }}>
      <Select
        placeholder="项目名称"
        style={{ width: 220 }}
        options={projectList}
        value={projectId}
        onChange={setProjectId}
        allowClear={false}
      />
      <Select
        placeholder="时间维度"
        style={{ width: 120 }}
        options={timeDimensionOptions}
        value={timeDimension}
        onChange={onChangeDimension}
        allowClear={false}
      />
      {timeDimension === 'DAY' ? (
        <DatePicker
          showSecond={false}
          format="YYYY-MM-DD"
          value={dateTime}
          onChange={setDateTime}
          allowClear={false}
        />
      ) : timeDimension === 'WEEK' ? (
        <DatePicker.WeekPicker allowClear={false} value={dateTime} onChange={setDateTime} />
      ) : timeDimension === 'MONTH' ? (
        <DatePicker.MonthPicker allowClear={false} value={dateTime} onChange={setDateTime} />
      ) : timeDimension === 'QUARTER' ? (
        <DatePicker.QuarterPicker allowClear={false} value={dateTime} onChange={setDateTime} />
      ) : (
        <DatePicker.YearPicker allowClear={false} value={dateTime} onChange={setDateTime} />
      )}
    </Space>
  )
}
export default Search
