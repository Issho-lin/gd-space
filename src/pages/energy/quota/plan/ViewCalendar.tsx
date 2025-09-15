import type { CalendarProps } from 'antd'
import { Calendar, Card, Col, Popover, Radio, Row, Space, Typography } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CALENDAR_VIEW_MODE_OPTIONS, MONTH_MAP, TAG_MAP } from './const'
import { LeftCircleOutlined, RightCircleOutlined } from '@ant-design/icons'
import styles from './Calendar.module.less'
import cx from 'classnames'
import type { ReqAddQuotaPlan } from '@/api/energy/quota'
import React from 'react'
import { cancelRequest } from '@/utils/request'
import { useApi, useLocation } from '@hooks'

interface IProps {
  value?: ReqAddQuotaPlan['energyQuotaCalendarList']
  startDate?: string
  endDate?: string
  unit?: string
}

const ViewCalendar: React.FC<IProps> = ({ value, startDate, endDate, unit }) => {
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
      map.set(item.quotaDate, item)
    })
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
      return (
        dayjs(current).get('M') === m - 1 &&
        dayjs(current).add(1, 'day').isAfter(startDate) &&
        dayjs(current).subtract(1, 'day').isBefore(endDate)
      )
    },
    [endDate, startDate],
  )

  const { useDayMonitorApi } = useApi('EnergyQuota')
  const { dayEnergyMap, getDayMonitor } = useDayMonitorApi()
  const { query } = useLocation<{ quotaPlanId: number }>()

  const popoverContent = useCallback(
    (date: string) => {
      const info = dayEnergyMap.get(date)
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
            <Typography.Text type="success">
              {info?.actualEnergy ?? '--'} {unit}
            </Typography.Text>
          </Row>
          <Row>
            能耗差额：
            <Typography.Text type="warning">
              {info?.deviationEnergy ?? '--'} {unit}
            </Typography.Text>
          </Row>
        </Space>
      )
    },
    [dayEnergyMap, unit],
  )

  const onOpenChange = useCallback(
    (v: boolean, date: string) => {
      if (!query.quotaPlanId || !v) return
      cancelRequest('cancel')
      getDayMonitor({ quotaPlanId: query.quotaPlanId, dayTime: date })
    },
    [getDayMonitor, query.quotaPlanId],
  )

  useEffect(() => {
    setTimeout(() => {
      document.querySelectorAll('.ant-picker-cell').forEach((node) => node.removeAttribute('title'))
    }, 1000)
  }, [])

  const monthCellRender: CalendarProps<Dayjs>['cellRender'] = useCallback(
    (current) => {
      const { tag, info, date } = getCurrentTag(current)
      return (
        <Popover
          content={popoverContent(date)}
          placement="bottom"
          onOpenChange={(v) => onOpenChange(v, date)}
        >
          <div className={styles['month-day-cell']}>
            <Row justify="space-between" align="middle">
              {dayjs(current).format('DD')}
              {validDate(current, month) && TAG_MAP.get(tag)}
            </Row>
            {validDate(current, month) && (
              <Row justify="end" align="middle" style={{ marginTop: 20, flexWrap: 'nowrap' }}>
                <h3 style={{ color: info?.isModifiedEnergy ? 'red' : 'inherit' }}>
                  {String(info?.modifiedEnergy ?? info?.quotaEnergy ?? '--')}
                </h3>
                &nbsp;
                <span>{unit}</span>
              </Row>
            )}
          </div>
        </Popover>
      )
    },
    [popoverContent, getCurrentTag, month, onOpenChange, unit, validDate],
  )

  const yearCellRender = useCallback(
    (current, item) => {
      const { tag, date } = getCurrentTag(current)
      return (
        <Popover
          content={popoverContent(date)}
          placement="bottom"
          onOpenChange={(v) => onOpenChange(v, date)}
        >
          <Row justify="center">
            <div
              className={cx(styles['year-day-cell'], {
                [styles[tag]]: validDate(current, item),
              })}
            >
              {dayjs(current).format('DD')}
            </div>
          </Row>
        </Popover>
      )
    },
    [getCurrentTag, onOpenChange, popoverContent, validDate],
  )

  const tags = useMemo(() => {
    return [...TAG_MAP.entries()].map(([key, label]) => ({
      key,
      label,
    }))
  }, [])

  const monthTotalMap = useMemo(() => {
    const map = new Map()
    value?.forEach((item) => {
      const key = dayjs(item.quotaDate).format('YYYY-MM')
      const cur = map.get(key) ?? 0
      map.set(
        key,
        parseFloat(
          Number(Number(cur) + Number(item.modifiedEnergy ?? item.quotaEnergy)).toFixed(3),
        ),
      )
    })
    console.log(map)
    return map
  }, [value])

  return (
    <Card
      title={
        <Row justify="space-between">
          <Radio.Group
            options={CALENDAR_VIEW_MODE_OPTIONS}
            optionType="button"
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value)}
          />
          <Row justify="center" align="middle" className={styles['calender-header']}>
            <LeftCircleOutlined
              onClick={onMinus}
              style={{
                fontSize: 18,
                color: disableMinus ? '#cccccc' : '#98baf3',
                cursor: disableMinus ? 'not-allowed' : 'pointer',
              }}
            />
            <span className={styles.input}>
              {viewMode === 'month' ? `${year}-${String(month).padStart(2, '0')}` : year}
            </span>
            <RightCircleOutlined
              onClick={onPlus}
              style={{
                fontSize: 18,
                color: disablePlus ? '#cccccc' : '#98baf3',
                cursor: disablePlus ? 'not-allowed' : 'pointer',
              }}
            />
          </Row>
          <Space>
            {tags.map((item) => (
              <React.Fragment key={item.key}>{item.label}</React.Fragment>
            ))}
          </Space>
        </Row>
      }
      headStyle={{ fontWeight: 'normal' }}
    >
      <Row style={{ display: viewMode === 'month' ? 'flex' : 'none' }}>
        <Calendar
          mode="month"
          className="month-calendar"
          headerRender={() => null}
          value={dayjs(`${year}-${month}-01`)}
          disabledDate={(currentDate) => {
            if (
              dayjs(currentDate).get('M') !== month - 1 ||
              dayjs(currentDate).isBefore(startDate) ||
              dayjs(currentDate).isAfter(endDate)
            ) {
              return true
            }
            return false
          }}
          fullCellRender={monthCellRender}
        />
      </Row>
      <Row gutter={6} style={{ display: viewMode === 'year' ? 'flex' : 'none' }}>
        {monthArr.map((item) => (
          <Col key={`${year}-${item}`} span={8} style={{ marginBottom: 6 }}>
            <Card>
              <Space direction="vertical">
                <Row justify="space-between">
                  <span>{MONTH_MAP[item - 1]}</span>
                  <span>
                    {monthTotalMap.get(`${year}-${String(item).padStart(2, '0')}`)} {unit}
                  </span>
                </Row>
                <Calendar
                  mode="month"
                  fullscreen={false}
                  headerRender={() => null}
                  value={dayjs(`${year}-${item}-01`)}
                  disabledDate={(currentDate) => {
                    if (
                      dayjs(currentDate).get('M') !== item - 1 ||
                      dayjs(currentDate).isBefore(startDate) ||
                      dayjs(currentDate).isAfter(endDate)
                    ) {
                      return true
                    }
                    return false
                  }}
                  fullCellRender={(date) => yearCellRender(date, item)}
                />
              </Space>
            </Card>
          </Col>
        ))}
      </Row>
    </Card>
  )
}
export default ViewCalendar
