/*
 * @Author: linqibin
 * @Date: 2024-11-05 08:36:33
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-17 11:24:18
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/detail'
import { Button, ButtonSeries, FuncButton, Modal, Select } from '@components'
import { Calendar, type CalendarProps, Col, ConfigProvider, DatePicker, Row, Space } from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'
import cx from 'classnames'
import styles from './index.module.less'
import { CaretLeftOutlined, CaretRightOutlined } from '@ant-design/icons'
import CheckCard from '@/components/check/CheckCard'
import { DTAE_FILTER_OPTIONS } from './const'
import { useApi } from '@hooks'
import { useProjectStore } from '@store/projects'

const StadiumPriceCalendar: React.FC = () => {
  const {
    ZoneStadium: { useStadiumList, useStadiumPriceCalendarApi, useStadiumPriceSchemeList },
  } = useApi('Zone')
  const { getStadiumPriceCalendar, setStadiumPriceCalendar, confirmLoading } =
    useStadiumPriceCalendarApi()

  const { useHolidayApi } = useApi('EnergyHoliday')
  const { getHolidayByTime, timeHolidaySet } = useHolidayApi()

  const projectList = useProjectStore((state) => state.projectList)

  const [projectId, setProjectId] = useState<number>()
  const [venueId, setVenueId] = useState<number>()

  const { stadiumList } = useStadiumList(projectId)
  const { schemeList } = useStadiumPriceSchemeList(venueId)

  const [isEdit, setIsEdit] = useState(false)
  const [year, setYear] = useState(dayjs().get('y'))
  const [month, setMonth] = useState(dayjs().get('M') + 1)
  const [dateRange, setDateRange] = useState([
    dayjs(),
    dayjs(dayjs().format('YYYY-MM-' + dayjs().daysInMonth())),
  ])

  const [selectedDate, setSelectedDate] = useState<string[]>([])
  const [schemeMap, setSchemeMap] = useState<Map<string, number>>(new Map())
  const [newMap, setNewMap] = useState<Map<string, number>>(new Map())

  const schemeColorMap = useMemo(() => {
    const map = new Map<number, string>()
    schemeList.forEach((item) => {
      map.set(item.value, item.color)
    })
    return map
  }, [schemeList])

  const mergeSchemeMap = useMemo(() => {
    return new Map([...schemeMap, ...newMap])
  }, [newMap, schemeMap])

  useEffect(() => {
    if (projectList.length) {
      setProjectId(projectList[0].value)
    }
  }, [projectList])

  useEffect(() => {
    if (stadiumList.length) {
      setVenueId(stadiumList[0].value)
    } else {
      setVenueId(undefined)
    }
  }, [stadiumList])

  const getCalendarData = useCallback(async () => {
    if (!venueId) {
      return
    }
    // const [timeStart, timeEnd] = dateRange.map(item => dayjs(item).format('YYYY/MM/DD'))
    const timeStart = `${year}/${month}/01`
    const timeEnd = `${year}/${month}/${dayjs(timeStart).daysInMonth()}`
    const res = await getStadiumPriceCalendar({
      venueId,
      timeStart,
      timeEnd,
    })
    setSchemeMap(() => {
      const m = new Map()
      res.forEach((item) => {
        m.set(item.dayTime, item.planId)
      })
      return m
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, venueId, year])

  useEffect(() => {
    getCalendarData()
  }, [getCalendarData])

  useEffect(() => {
    const startTime = `${year}-${month}-01`
    const endTime = `${year}-${month}-${dayjs(startTime).daysInMonth()}`
    getHolidayByTime({
      startTime: dayjs(startTime).format('YYYY-MM-DD'),
      endTime: dayjs(endTime).format('YYYY-MM-DD'),
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, year])

  const [startYear, startMonth] = useMemo(() => {
    return [dayjs().get('y'), dayjs().get('M') + 1]
  }, [])

  const [endYear, endMonth] = useMemo(() => {
    return [dayjs().add(1, 'year').get('y'), 12]
  }, [])

  const [filters, setFilters] = useState<number[]>([])

  const getAllDatesInMonth = () => {
    const [start, end] = dateRange
    const daysInMonth = end.get('date') - start.get('date')
    const dates: string[] = []
    for (let i = 0; i <= daysInMonth; i++) {
      dates.push(start.add(i, 'day').format('YYYY-MM-DD'))
    }
    console.log(dates)
    return dates
  }

  function getAllDaysInMonth(keys: number[]) {
    // 获取指定月份的第一天
    const [start, end] = dateRange
    const daysInMonth = end.get('date') - start.get('date')
    const days: string[] = []
    let date = start

    const weekdaySet = new Set(keys.filter((k) => k < 8).map((k) => k % 7))
    const holidaySet = new Set(keys.filter((k) => k > 7))

    for (let i = 0; i <= daysInMonth; i++) {
      // 检查当前日期是否是周一 (day() 返回 1 表示周一)
      console.log(date.day())
      // 周末
      if (holidaySet.has(8) && (date.day() === 0 || date.day() === 6)) {
        days.push(date.format('YYYY-MM-DD'))
      }
      if (weekdaySet.has(date.day())) {
        days.push(date.format('YYYY-MM-DD'))
      }
      // 日期加 1 天
      date = date.add(1, 'day')
    }
    return [...new Set(days)]
  }

  const onFilters = (keys: number[], item: number) => {
    let curKeys: number[] = []
    if (!keys.length) {
      curKeys = []
    } else if (item === 0) {
      curKeys = [0]
    } else if (item === -1) {
      curKeys = [-1]
    } else {
      curKeys = keys.filter((k) => k > 0)
    }
    setFilters(curKeys)
    if (item === 0) {
      if (!curKeys.length) {
        setSelectedDate([])
      } else {
        setSelectedDate(getAllDatesInMonth())
      }
      return
    }
    if (item === -1) {
      setSelectedDate([])
      return
    }
    setSelectedDate(getAllDaysInMonth(curKeys))
    console.log(curKeys)
  }

  const onDateCell = useCallback(
    (date: string) => {
      if (!isEdit) {
        return
      }
      setFilters([])
      setSelectedDate((pre) => {
        if (pre.includes(date)) {
          return pre.filter((p) => p !== date)
        }
        return [...pre, date]
      })
    },
    [isEdit],
  )

  const monthCellRender: CalendarProps<Dayjs>['cellRender'] = useCallback(
    (current) => {
      const curDate = dayjs(current).format('YYYY-MM-DD')
      const scheme = mergeSchemeMap.get(curDate)
      const color = scheme ? schemeColorMap.get(scheme) : '#6b9df1'
      const [start, end] = dateRange
      const disabled = dayjs(current).isBefore(start, 'day') || dayjs(current).isAfter(end, 'day')
      return (
        <div
          className={cx(styles.date_cell, {
            [styles.selected]: selectedDate.includes(curDate),
            // @todo：首次进来最后一天有问题
            // [styles.disabled]: current < start || current > end,
            [styles.disabled]: disabled,
          })}
          onClick={() => {
            if (disabled) {
              return
            }
            onDateCell(curDate)
          }}
        >
          {timeHolidaySet.has(curDate) && <span className={styles.star}>*</span>}
          {dayjs(current).format('D')}
          {!!scheme && (
            <span className={styles.tag}>
              <span
                className={styles.background}
                style={{ borderTopColor: color, borderRightColor: color }}
              />
              <i className={styles.tag_text}>{scheme}</i>
            </span>
          )}
        </div>
      )
    },
    [dateRange, mergeSchemeMap, onDateCell, schemeColorMap, selectedDate, timeHolidaySet],
  )

  const onMinus = () => {
    let y = year,
      m = month
    if (y === startYear && m === startMonth) {
      return
    }
    if (m === 1) {
      y--
      m = 12
    } else {
      m--
    }
    setYear(y)
    setMonth(m)
    setFilters([])
    setSelectedDate([])

    let start = dayjs(`${y}-${m}-01`)
    if (y === startYear && m === startMonth) {
      start = dayjs()
    }
    setDateRange([start, dayjs(dayjs(`${y}-${m}-${start.daysInMonth()}`))])
  }

  const onPlus = () => {
    let y = year,
      m = month
    if (y === endYear && m === endMonth) {
      return
    }
    if (m === 12) {
      y++
      m = 1
    } else {
      m++
    }
    setYear(y)
    setMonth(m)
    setFilters([])
    setSelectedDate([])
    setDateRange([
      dayjs(`${y}-${m}-01`),
      dayjs(dayjs(`${y}-${m}-${dayjs(`${y}-${m}`).daysInMonth()}`)),
    ])
  }

  const onChangeRange = (v: dayjs.Dayjs[]) => {
    setDateRange(v)
    setFilters([])
    setSelectedDate([])
  }

  // @todo：修改禁用条件
  const disabledRange = (current: dayjs.Dayjs) => {
    let start = dayjs(`${year}-${month}-01`)
    if (start.isBefore(dayjs(), 'day')) {
      start = dayjs()
    }
    const end = dayjs(dayjs(`${year}-${month}-${start.daysInMonth()}`))
    console.log(current, start, end)
    // return current < start.endOf('day') || current > end.endOf('day')
    // return current === start
    return dayjs(current).isBefore(start, 'day') || dayjs(current).isAfter(end, 'day')
  }

  const onSetScheme = (v: number) => {
    if (v === -1) {
      setNewMap((pre) => {
        selectedDate.forEach((d) => {
          // @ts-ignore
          pre.set(d, '')
        })
        return new Map(pre)
      })
      // setNewMap(pre => {
      //   selectedDate.forEach((d) => {
      //     pre.delete(d)
      //   })
      //   return new Map(pre)
      // })
      return
    }
    // setSchemeMap((pre) => {
    //   selectedDate.forEach((d) => {
    //     pre.set(d, v)
    //   })
    //   return new Map(pre)
    // })
    setNewMap((pre) => {
      selectedDate.forEach((d) => {
        pre.set(d, v)
      })
      return new Map(pre)
    })
  }

  const onCancel = () => {
    setFilters([])
    setSelectedDate([])
    setIsEdit(false)
    setNewMap(new Map())
  }

  const onSave = async () => {
    const timePlans: { planId: number; dayTime: string }[] = []
    for (const [key, value] of mergeSchemeMap.entries()) {
      timePlans.push({ dayTime: key, planId: value })
    }
    if (!venueId) {
      return
    }
    const code = await setStadiumPriceCalendar({ venueId, timePlans })
    if (code === 200) {
      getCalendarData()
      onCancel()
    }
  }

  const [modal, contextHolder] = Modal.useModal()

  const geSettingSize = () => {
    let count = 0
    for (const [key, value] of newMap.entries()) {
      // @ts-ignore
      if (typeof value === 'number' || (value === '' && schemeMap.has(key))) {
        count++
      }
    }
    return count
  }

  const onChangeProject = (v: number) => {
    if (geSettingSize() === 0) {
      setProjectId(v)
      onCancel()
      return
    }
    modal.confirm({
      title: '当前场馆有价格日历设置未保存，是否保存？',
      okText: '是',
      cancelText: '否',
      centered: true,
      onOk: async () => {
        await onSave()
        setProjectId(v)
      },
      onCancel: () => {
        setProjectId(v)
        onCancel()
      },
    })
  }

  const onChangeVenue = (v: number) => {
    if (geSettingSize() === 0) {
      setVenueId(v)
      onCancel()
      return
    }
    modal.confirm({
      title: '当前场馆有价格日历设置未保存，是否保存？',
      okText: '是',
      cancelText: '否',
      centered: true,
      onOk: async () => {
        await onSave()
        setVenueId(v)
      },
      onCancel: () => {
        setVenueId(v)
        onCancel()
      },
    })
  }

  return (
    <Layout
      mode="submit"
      title="价格日历表"
      renderButton={
        <FuncButton
          code={['edit']}
          render={{
            edit: venueId ? (
              isEdit ? (
                <ButtonSeries>
                  <Button onClick={onCancel}>取消</Button>
                  <Button type="primary" icon="submit" onClick={onSave} loading={confirmLoading}>
                    保存
                  </Button>
                </ButtonSeries>
              ) : (
                <Button type="primary" icon="edit" onClick={() => setIsEdit(true)}>
                  编辑
                </Button>
              )
            ) : (
              <></>
            ),
          }}
        />
      }
    >
      <Row style={{ width: 800, margin: '10px auto' }} justify="end">
        <Space.Compact>
          <Select
            style={{ width: 200 }}
            placeholder="选择项目"
            options={projectList}
            value={projectId}
            onChange={onChangeProject}
          />
          <Select
            style={{ width: 200 }}
            placeholder="选择场馆"
            options={stadiumList}
            value={venueId}
            onChange={onChangeVenue}
          />
        </Space.Compact>
      </Row>
      <Row className={styles['calender-header']} justify="space-between" align="middle">
        <Row justify="center" align="middle">
          <a
            onClick={onMinus}
            className={cx(styles.prev, {
              [styles.disabled]: year === startYear && month === startMonth,
            })}
          >
            <CaretLeftOutlined />
          </a>
          <span className={styles.input}>{`${year}年${String(month).padStart(2, '0')}月`}</span>
          <a
            onClick={onPlus}
            className={cx(styles.next, {
              [styles.disabled]: year === endYear && month === endMonth,
            })}
          >
            <CaretRightOutlined />
          </a>
        </Row>
        {isEdit && (
          <div style={{ userSelect: 'none' }}>
            操作日期范围：
            <DatePicker.RangePicker
              allowClear={false}
              value={dateRange as any}
              onChange={onChangeRange as any}
              disabledDate={disabledRange}
              size="small"
              bordered={false}
              style={{ width: 220 }}
            />
          </div>
        )}
      </Row>
      <Row style={{ width: 800, margin: 'auto' }} justify="center">
        <Calendar
          className={styles['month-calendar']}
          mode="month"
          headerRender={() => null}
          fullCellRender={monthCellRender}
          value={dayjs(`${year}-${month}-01`)}
          disabledDate={(currentDate) => {
            if (dayjs(currentDate).get('M') !== month - 1) {
              return true
            }
            return false
          }}
        />
      </Row>
      <div className={styles.config} style={{ width: 1000, margin: 'auto', paddingBottom: 60 }}>
        <div className={styles.tips}>
          提醒：<span style={{ color: 'red' }}>*</span>
          &nbsp;表示节假日，右上角数字表示采用的对应价格方案。
        </div>
        {isEdit && (
          <>
            <h4 style={{ marginBottom: 20, marginTop: 40 }}>日期筛选</h4>
            <CheckCard.Group value={filters} onChange={onFilters as any}>
              <Row gutter={10}>
                {DTAE_FILTER_OPTIONS.map((item) => (
                  <Col key={item.value}>
                    <CheckCard
                      style={{ fontSize: 14, lineHeight: '36px', padding: '0 20px' }}
                      iconStyle={{ bottom: '-13px' }}
                      value={item.value}
                    >
                      {item.label}
                    </CheckCard>
                  </Col>
                ))}
              </Row>
            </CheckCard.Group>
          </>
        )}
        <h4 style={{ marginBottom: 20, marginTop: 40 }}>{isEdit ? '方案设置' : '价格方案'}</h4>
        <ConfigProvider theme={{ token: { colorPrimary: '#6b9df1' } }}>
          <Button.Group>
            <Button type="primary" size="large" onClick={() => onSetScheme(-1)}>
              不设
            </Button>
            {schemeList.map((item) => (
              <Button
                type="primary"
                size="large"
                key={item.value}
                onClick={() => onSetScheme(item.value as number)}
                style={{ backgroundColor: item.color }}
              >
                {item.value}. {item.label}
              </Button>
            ))}
          </Button.Group>
        </ConfigProvider>
      </div>
      {contextHolder}
    </Layout>
  )
}
export default StadiumPriceCalendar
