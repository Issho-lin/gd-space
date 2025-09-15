/*
 * @Author: linqibin
 * @Date: 2023-05-16 11:14:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-14 18:03:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import {
  useState,
  useImperativeHandle,
  useCallback,
  useMemo,
  forwardRef,
  // useEffect,
} from 'react'
import { Input, Tabs } from 'antd'
import * as cronjsMatcher from '@datasert/cronjs-matcher'
// import SecondPane from './SecondPane'
import MinutePane from './MinutePane'
import HourPane from './HourPane'
import DayPane from './DayPane'
import MonthPane from './MonthPane'
import WeekPane from './WeekPane'
// import YearPane from './YearPanel'

import {
  // secondRegex,
  minuteRegex,
  hourRegex,
  dayRegex,
  monthRegex,
  weekRegex,
  yearRegex,
} from './cron-regex'
import './index.less'
import QnnReactCronContext from './GlobalContext'
// import Button from '../button'
import dayjs from 'dayjs'
// import dayjs from 'dayjs'
import { useTranslation } from 'react-i18next'
QnnReactCronContext.displayName = 'qnn-react-cron config provider'
const QnnReactCronContextProvider = QnnReactCronContext.Provider
interface IP {
  style?: React.CSSProperties
  value?: string
  onChange?: (value: string) => void
  panesShow?: {
    second?: boolean
    minute?: boolean
    hour?: boolean
    day?: boolean
    week?: boolean
    month?: boolean
    year?: boolean
  }
  defaultTab?: string
}
export interface ICronRef {
  parseToUI?: (value: string) => Promise<any>
  generate?: () => string
}
const Cron: React.ForwardRefRenderFunction<ICronRef, IP> & {
  Provider: typeof QnnReactCronContextProvider
} = (props, ref) => {
  const { t } = useTranslation('components')
  const {
    style,
    // value,
    // onChange,
    defaultTab = 'second',
  } = props
  const [currentTab, setCurrentTab] = useState(defaultTab)
  // const [second, setSecond] = useState('*')
  const [minute, setMinute] = useState('*')
  const [hour, setHour] = useState('*')
  const [day, setDay] = useState('*')
  const [month, setMonth] = useState('*')
  const [week, setWeek] = useState('?')
  // const [year, setYear] = useState('*')

  const cronExp = useMemo(() => {
    return [0, minute, hour, day, month, week].join(' ')
  }, [minute, hour, day, month, week])
  const onParse = useCallback((value: string) => {
    return new Promise((resolve) => {
      if (value) {
        try {
          let [minuteValue, hourVal, dayVal, monthVal, weekVal, yearVal] = value.split(' ')
          // secondVal = secondRegex.test(secondVal) ? secondVal : '*'
          minuteValue = minuteRegex.test(minuteValue) ? minuteValue : '*'
          hourVal = hourRegex.test(hourVal) ? hourVal : '*'
          dayVal = dayRegex.test(dayVal) ? dayVal : '*'
          monthVal = monthRegex.test(monthVal) ? monthVal : '*'
          weekVal = weekRegex.test(weekVal) ? weekVal : '?'
          weekVal = dayVal !== '?' ? '?' : weekVal
          // console.log('yearVal', value.split(" "), yearVal, yearRegex.test(yearVal))
          // return;
          yearVal = yearRegex.test(yearVal) ? yearVal : '*'
          // setSecond(secondVal)
          setMinute(minuteValue)
          setHour(hourVal)
          setDay(dayVal)
          setMonth(monthVal)
          setWeek(weekVal)
          // setYear(yearVal)
          resolve({
            value,
            // secondVal,
            minuteValue,
            hourVal,
            dayVal,
            monthVal,
            weekVal,
            yearVal,
          })
        } catch (error) {
          // setSecond('*')
          setMinute('*')
          setHour('*')
          setDay('*')
          setMonth('*')
          setWeek('?')
          // setYear('*')
          resolve({})
        }
      } else {
        // setSecond('*')
        setMinute('*')
        setHour('*')
        setDay('*')
        setMonth('*')
        setWeek('?')
        // setYear('*')
        resolve({})
      }
    })
  }, [])

  // const onGenerate = () => {
  //   if (onChange) {
  //     onChange(cronExp)
  //   }
  // }

  const onChangeDay = useCallback((v: string) => {
    console.log('day----', v)
    setDay(v)
    if (v !== '?') {
      setWeek('?')
    }
  }, [])
  const onChangeWeek = useCallback((v: string) => {
    console.log('week----', v)
    setWeek(v)
    if (v !== '?') {
      setDay('?')
    }
  }, [])
  useImperativeHandle(
    ref,
    () => ({
      parseToUI: onParse,
      generate: () => cronExp,
    }),
    [cronExp, onParse],
  )

  // const [isLoading, setIsLoading] = useState(false)
  const [runTimes, setRunTimes] = useState<string[]>([])
  const onRun = () => {
    // setIsLoading(true)
    setTimeout(() => {
      console.time()
      const times = cronjsMatcher.getFutureMatches(cronExp, {
        matchCount: 10,
        timezone: 'Asia/Shanghai',
        hasSeconds: true,
      })
      console.log(times)
      console.timeEnd()
      setRunTimes(times.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')))
      // setIsLoading(false)
    }, 300)
  }
  return (
    <div className={'qnn-react-cron'} style={style}>
      <Tabs
        activeKey={currentTab}
        onChange={setCurrentTab}
        className={'Tabs'}
        // tabBarExtraContent={
        //   <Button type="primary" onClick={onGenerate}>
        //     生成
        //   </Button>
        // }
      >
        <Tabs.TabPane key="minute" tab={t('$分$')}>
          <MinutePane value={minute} onChange={setMinute} />
        </Tabs.TabPane>
        <Tabs.TabPane key="hour" tab={t('$时$')}>
          <HourPane value={hour} onChange={setHour} />
        </Tabs.TabPane>
        <Tabs.TabPane key="day" tab={t('$日$')}>
          <DayPane value={day} onChange={onChangeDay} />
        </Tabs.TabPane>
        <Tabs.TabPane key="month" tab={t('$月$')}>
          <MonthPane value={month} onChange={setMonth} />
        </Tabs.TabPane>
        <Tabs.TabPane key="week" tab={t('$周$')}>
          <WeekPane value={week} onChange={onChangeWeek} />
        </Tabs.TabPane>
        {/* <Tabs.TabPane key="year" tab="年">
          <YearPane value={year} onChange={setYear} />
         </Tabs.TabPane> */}
      </Tabs>
      <br />

      <div className="cron-exp-box">
        <div className="cron-exp-box-title">{t('$表达式$')}</div>
        <div
          style={{
            marginBottom: 16,
          }}
        >
          <label
            style={{
              marginBottom: 10,
            }}
          >
            {t('$Cron表达式$')}
          </label>
          <Input value={cronExp} readOnly />
        </div>
        <div>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 10,
            }}
          >
            {t('$最近10次运行时间$')}{' '}
            <a
              onClick={onRun}
              style={{
                marginLeft: 10,
              }}
            >
              {t('$解析$')}
            </a>
          </label>
          <Input.TextArea rows={4} readOnly value={runTimes.join('\n')} />
        </div>
      </div>
      {/* {isLoading && (
        <div className="cron-run-loading">
          <Spin size="large" />
        </div>
       )} */}
    </div>
  )
}
Cron.Provider = QnnReactCronContextProvider
export default forwardRef(Cron)
