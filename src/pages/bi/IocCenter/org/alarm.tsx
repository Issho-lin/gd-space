/*
 * @Author: linqibin
 * @Date: 2022-06-02 14:43:48
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-16 14:33:10
 * @Description: 异常警告
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { useMemo } from 'react'
// import { randomNumArr } from '@/utils/uuid'
import Tabs from '../project/tab'
import StatisCard from '../project/card'
// import { useOrgAlarm } from '../hooks/useOrgApi'
import { cfz } from '@/components/charts/tool'
import styles from './alarm.vw.module.less'
import type { OrgAlarmStatisType } from '@/api/bi/ioc'

const tabs = [
  {
    label: '今日',
    value: 1,
  },
  {
    label: '本月',
    value: 2,
  },
]

type PropsType = {
  onChange?: (active: React.Key) => void
  statis?: OrgAlarmStatisType
  chartData: {
    xAxis: string[]
    yAxis: number[]
  }
  active: React.Key
}

const Alarm: React.FC<PropsType> = ({ onChange, statis, chartData, active }) => {
  // const {
  //   changeOrgAlarmType: onChange,
  //   orgAlarmStatis: statis,
  //   orgAlarmChart: chartData,
  // } = useOrgAlarm(1)

  const statisData = useMemo(() => {
    return [
      {
        label: '异常总数',
        value: statis?.total?.toLocaleString() || '--',
      },
      {
        label: '已处理',
        value: statis?.doSum?.toLocaleString() || '--',
      },
      {
        label: '待处理',
        value: statis?.unDoSum?.toLocaleString() || '--',
      },
    ]
  }, [statis])

  const interval = useMemo(() => {
    if (Math.max(...(chartData.yAxis || [])) < 5) {
      return {
        interval: 1,
        min: 0,
        max: 5,
      }
    }
    return {}
  }, [chartData.yAxis])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        confine: true,
        textStyle: {
          fontSize: cfz(14),
        },
      },
      legend: {
        show: false,
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: cfz(12),
            color: '#FFFFFF',
            rotate: 30,
            formatter: function (value: string) {
              if (value.length > 4) {
                return value.slice(0, 4) + ' ...'
              }
              return value
            },
          },
          axisLine: {
            lineStyle: {
              color: '#384D6B',
            },
          },
          axisTick: {
            show: false,
          },
          data: chartData.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: '#FFFFFF',
            fontSize: cfz(12),
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(0, 159, 217, 0.2)',
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: '#2B344C',
            },
          },
          ...interval,
          name: '数量（个）',
          nameGap: cfz(20),
          nameTextStyle: { color: '#FFFFFF', fontSize: cfz(12), align: 'center' },
        },
      ],
      grid: {
        left: '5%',
        right: '5%',
        top: '22%',
        bottom: '4%',
        containLabel: true,
      },
      series: [
        {
          name: '告警值',
          type: 'bar',
          barWidth: 5,
          data: chartData.yAxis,
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 1,
              y2: 1,
              colorStops: [
                { offset: 0, color: '#E44E2C' },
                { offset: 1, color: '#FF7541' },
              ],
              global: false,
            },
          },
        },
      ],
    }
  }, [chartData.xAxis, chartData.yAxis, interval])
  return (
    <>
      <Tabs data={tabs} onChange={onChange} active={active} />
      <StatisCard data={statisData} />
      <div className={styles.chart}>
        <BarChart option={option} height="100%" />
      </div>
    </>
  )
}
export default Alarm
