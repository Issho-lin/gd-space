import type { CalendarProps } from 'antd'
import { Calendar, Col, Popover, Radio, Row, Space, Typography } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CALENDAR_VIEW_MODE_OPTIONS, MONTH_MAP } from '../quota/plan/const'
import { CaretLeftOutlined, CaretRightOutlined } from '@ant-design/icons'
import styles from './calendar.module.less'
import cx from 'classnames'
import React from 'react'
import { Loading, SubTitle } from '@components'
import { CALENDAR_CELL_COLOR, DAY_TYPE_MAP, calendarLegend } from './const'
import Legend from '../quota/monitor/legend'
import type { EnergyOverview } from '@/api/energy'
import DatePopover from './datePopover'
import { Link } from 'react-router-dom'

interface IProps {
  value?: EnergyOverview.ResMonitorDay[]
  startDate?: string
  endDate?: string
  unit?: string
  onChangeDate?: (e: { mode: string; date: string }) => void
  statis?: { dayEnergy: string; monthEnergy: string; yearEnergy: string }
  loading?: boolean
  monthTotalMap?: Map<string, string>
}

const ViewCalendar: React.FC<IProps> = ({
  value,
  startDate,
  endDate,
  unit,
  onChangeDate,
  statis,
  loading,
  monthTotalMap,
}) => {
  const [viewMode, setViewMode] = useState('month')

  const [year, setYear] = useState(dayjs().get('y'))
  const [month, setMonth] = useState(dayjs().get('M') + 1)

  const [startYear, startMonth] = useMemo(() => {
    if (!startDate) {
      return [dayjs().get('y'), dayjs().get('M') + 1]
    }
    return [dayjs(startDate).get('y'), dayjs(startDate).get('M') + 1]
  }, [startDate])

  const [endYear, endMonth] = useMemo(() => {
    if (!endDate) {
      return [dayjs().get('y') + 10, 12]
    }
    return [dayjs(endDate).get('y'), dayjs(endDate).get('M') + 1]
  }, [endDate])

  useEffect(() => {
    setYear(startYear)
    setMonth(startMonth)
  }, [startMonth, startYear])

  const monthArr = useMemo(() => {
    if (year === startYear && year === endYear) {
      return new Array(endMonth - startMonth + 1).fill(0).map((_, idx) => idx + startMonth)
    }
    if (year === startYear) {
      return new Array(12 - startMonth + 1).fill(0).map((_, idx) => startMonth + idx)
    }
    if (year === endYear) {
      return new Array(endMonth).fill(0).map((_, idx) => idx + 1)
    }
    return new Array(12).fill(0).map((_, idx) => idx + 1)
  }, [endMonth, endYear, startMonth, startYear, year])

  const onMinus = () => {
    let y = year,
      m = month

    if (viewMode === 'month' && y === startYear && m === startMonth) {
      return
    }

    if (viewMode === 'year' && y === startYear) {
      return
    }

    if (viewMode === 'year') {
      y--
    } else if (m === 1) {
      y--
      m = 12
    } else {
      m--
    }
    setYear(y)
    setMonth(m)
  }

  const onPlus = () => {
    let y = year,
      m = month
    if (viewMode === 'month' && y === endYear && m === endMonth) {
      return
    }
    if (viewMode === 'year' && y === endYear) {
      return
    }
    if (viewMode === 'year') {
      y++
    } else if (m === 12) {
      y++
      m = 1
    } else {
      m++
    }
    setYear(y)
    setMonth(m)
  }

  const disableMinus = useMemo(() => {
    return (
      (viewMode === 'month' && startYear && month === startMonth) ||
      (viewMode === 'year' && year === startYear)
    )
  }, [month, startMonth, startYear, viewMode, year])

  const disablePlus = useMemo(() => {
    return (
      (viewMode === 'month' && year === endYear && month === endMonth) ||
      (viewMode === 'year' && year === endYear)
    )
  }, [endMonth, endYear, month, viewMode, year])

  const valueMap = useMemo(() => {
    const map = new Map()
    value?.forEach((item) => {
      if (item.actualEnergy) {
        map.set(item.dayTime, item)
      }
    })
    console.log(map)
    return map
  }, [value])

  const getCurrentTag = useCallback(
    (current) => {
      const d = dayjs(current).format('d')
      const date = dayjs(current).format('YYYY-MM-DD')
      const info = valueMap.get(date)
      const dateType = info?.dateType ?? (d === '0' || d === '6' ? 1 : 0)
      const tag = dateType === 1 ? 'weekend' : dateType === 2 ? 'holiday' : 'weekday'
      return { tag, date, info }
    },
    [valueMap],
  )

  const validDate = useCallback(
    (current, m) => {
      return dayjs(current).get('M') === m - 1 && valueMap.has(dayjs(current).format('YYYY-MM-DD'))
    },
    [valueMap],
  )

  const popoverContent = useCallback(
    (info: any) => {
      return (
        <Space direction="vertical">
          <Row>
            能耗定额：
            <span>
              {info?.planEnergy ?? '--'} {unit}
            </span>
          </Row>
          <Row>
            实际能耗：
            <Typography.Text type="warning">
              {info?.actualEnergy ?? '--'} {unit}
            </Typography.Text>
          </Row>
          <Row>
            能耗差额：
            <Typography.Text
              type={
                Number(info?.deviationEnergy) > 0
                  ? 'danger'
                  : Number(info?.deviationEnergy) < 0
                  ? 'success'
                  : undefined
              }
            >
              {info?.deviationEnergy ?? '--'} {unit}
            </Typography.Text>
          </Row>
        </Space>
      )
    },
    [unit],
  )

  useEffect(() => {
    setTimeout(() => {
      document.querySelectorAll('.ant-picker-cell').forEach((node) => node.removeAttribute('title'))
    }, 1000)
  }, [])

  const monthCellRender: CalendarProps<Dayjs>['cellRender'] = useCallback(
    (current) => {
      const { tag, info } = getCurrentTag(current)
      return (
        <Popover content={<DatePopover data={info} />} placement="bottom">
          <div
            className={styles['month-day-cell']}
            style={{
              backgroundColor: CALENDAR_CELL_COLOR.get(info?.deviationHeight) ?? '',
              color: CALENDAR_CELL_COLOR.has(info?.deviationHeight) ? '#ffffff' : 'inherit',
            }}
          >
            <div className={styles['month-day-cell-top']}>
              <span>{dayjs(current).format('D')}</span>
              <span>{validDate(current, month) && DAY_TYPE_MAP.get(tag)}</span>
            </div>
            {validDate(current, month) && (
              <div className={styles['month-day-cell-bottom']}>
                <span>{String(info?.actualEnergy ?? '--')}</span>
                &nbsp;
                <span>{unit}</span>
              </div>
            )}
          </div>
        </Popover>
      )
    },
    [getCurrentTag, month, unit, validDate],
  )

  const yearCellRender = useCallback(
    (current, item) => {
      const { info } = getCurrentTag(current)
      if (!validDate(current, item)) {
        return (
          <Row justify="center">
            <div className={styles['year-day-cell']}>{dayjs(current).format('DD')}</div>
          </Row>
        )
      }
      return (
        <Popover content={popoverContent(info)} placement="bottom">
          <Row justify="center">
            <div
              className={styles['year-day-cell']}
              style={{
                backgroundColor: CALENDAR_CELL_COLOR.get(info?.deviationHeight) ?? '',
                color: CALENDAR_CELL_COLOR.has(info?.deviationHeight) ? '#ffffff' : 'inherit',
              }}
            >
              {dayjs(current).format('DD')}
            </div>
          </Row>
        </Popover>
      )
    },
    [getCurrentTag, popoverContent, validDate],
  )

  useEffect(() => {
    onChangeDate?.({
      mode: viewMode,
      date: viewMode === 'month' ? `${year}-${String(month).padStart(2, '0')}` : `${year}`,
    })
  }, [month, onChangeDate, viewMode, year])

  return (
    <>
      <Row justify="space-between" style={{ width: '100%', marginTop: 40, marginBottom: 20 }}>
        <SubTitle>能耗定额日历</SubTitle>
        <Link to="/lighting/energyManage/quota-plan">详情</Link>
      </Row>
      <Row justify="space-between" style={{ marginBottom: 20 }}>
        <span className={styles.desc}>
          昨日累计：{statis?.dayEnergy ?? '--'}
          {unit ?? ''}&nbsp;&nbsp;&nbsp;&nbsp;本月累计：{statis?.monthEnergy ?? '--'}
          {unit ?? ''}&nbsp;&nbsp;&nbsp;&nbsp;年度累计：{statis?.yearEnergy ?? ''}
          {unit ?? ''}
        </span>
        <Radio.Group
          size="small"
          className="view_mode_select"
          options={CALENDAR_VIEW_MODE_OPTIONS}
          optionType="button"
          value={viewMode}
          onChange={(e) => setViewMode(e.target.value)}
        />
      </Row>
      <h3 className={styles.header}>
        <Row justify="center" align="middle" className={styles['calender-header']}>
          <a onClick={onMinus} className={cx(styles.prev, { [styles.disabled]: disableMinus })}>
            <CaretLeftOutlined />
          </a>
          <span className={styles.input}>
            {viewMode === 'month' ? `${year}年${String(month).padStart(2, '0')}月` : year + '年'}
          </span>
          <a onClick={onPlus} className={cx(styles.next, { [styles.disabled]: disablePlus })}>
            <CaretRightOutlined />
          </a>
        </Row>
        <Legend data={calendarLegend} fontSize={12} />
      </h3>
      <Row style={{ display: viewMode === 'month' ? 'flex' : 'none', position: 'relative' }}>
        <Calendar
          mode="month"
          className="month-calendar"
          headerRender={() => null}
          value={dayjs(`${year}-${month}-01`)}
          disabledDate={(currentDate) => {
            if (!validDate(currentDate, month)) {
              return true
            }
            return false
          }}
          fullCellRender={monthCellRender}
        />
        <Loading show={loading} />
      </Row>
      <Row
        className="year-calendar-row"
        style={{
          display: viewMode === 'year' ? 'flex' : 'none',
          position: 'relative',
          overflowY: loading ? 'hidden' : 'auto',
        }}
      >
        {monthArr.map((item) => (
          <Col className="year-calendar-col" key={`${year}-${item}`} span={8}>
            <>
              <Row justify="space-between" style={{ padding: '10px 12px' }}>
                <span style={{ fontSize: 12 }}>{MONTH_MAP[item - 1]}</span>
                <span style={{ fontSize: 12 }}>
                  {monthTotalMap?.get(`${year}-${String(item).padStart(2, '0')}`) ?? '--'} {unit}
                </span>
              </Row>
              <Calendar
                mode="month"
                className="year-calendar"
                fullscreen={false}
                headerRender={() => null}
                value={dayjs(`${year}-${item}-01`)}
                disabledDate={(currentDate) => {
                  if (!validDate(currentDate, item)) {
                    return true
                  }
                  return false
                }}
                fullCellRender={(date) => yearCellRender(date, item)}
              />
            </>
          </Col>
        ))}
        <Loading show={loading} />
      </Row>
    </>
  )
}
export default ViewCalendar
