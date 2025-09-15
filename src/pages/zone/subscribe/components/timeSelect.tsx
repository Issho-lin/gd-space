import cx from 'classnames'
import { useMemo } from 'react'
import dayjs from 'dayjs'
import './timeSelect.module.less'
import { message } from 'antd'

// 定义 TimeSelect 组件的属性类型
interface TimeSelectProps {
  timeRanges: string[] // 可选时间范围
  bookedTimeList: Set<string> // 已预定的时间列表
  value: string[] // 当前选择的时间段
  onChange: (v: string[]) => void // 选择时间段的回调函数
}

// 根据开始和结束时间生成时间列表
const getTimeList = (start: string, end: string) => {
  const date = dayjs().format('YYYY-MM-DD')
  const _start = dayjs(`${date} ${start}`, 'YYYY-MM-DD HH:mm')
  const _end = dayjs(`${date} ${end}`, 'YYYY-MM-DD HH:mm')
  const timeSet = new Set<string>()

  for (let i = _start; i.isBefore(_end) || i.isSame(_end); i = i.add(30, 'minute')) {
    timeSet.add(i.format('HH:mm'))
  }

  return timeSet
}

interface TimeSelectProps {
  timeRanges: string[]
  bookedTimeList: Set<string>
  value: string[]
  onChange: (v: string[]) => void
}

const TimeSelect: React.FC<TimeSelectProps> = ({ timeRanges, bookedTimeList, value, onChange }) => {
  const checkedSet = useMemo(() => {
    if (value.length < 2) {
      return new Set(value)
    }
    const [start, end] = value
    return getTimeList(start, end)
  }, [value])

  const onCheck = (item: string) => {
    if (bookedTimeList.has(item)) {
      return
    }
    if (value.length !== 1) {
      onChange([item])
      return
    }
    if (value.includes(item)) {
      onChange([])
      return
    }
    const [start, end] = [...value, item].sort((a, b) => (a < b ? -1 : 1))
    const timeSet = getTimeList(start, end)

    let flag = false
    for (const time of timeSet) {
      if (bookedTimeList.has(time)) {
        flag = true
        break
      }
    }
    if (flag) {
      message.warning('不能包含已被预定的时段')
      return
    }
    onChange([start, end])
  }

  return (
    <div className="meeting-components-time-select">
      <div className="header">
        <div className="label">请选择预定时间</div>
        <div className="legend">
          <div className="legend-item my-item">我的预约</div>
          <div className="legend-item">已被预约</div>
        </div>
      </div>
      <div className="body">
        <div className="body-title">时间段</div>
        <div className="body-content">
          {timeRanges.map((item) => (
            <div
              key={item}
              className={cx('item', {
                disabled: bookedTimeList.has(item),
                selected: checkedSet.has(item), // 确保选中状态正确触发
              })}
              onClick={() => onCheck(item)}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TimeSelect
