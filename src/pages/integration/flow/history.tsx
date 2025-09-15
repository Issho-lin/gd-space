/*
 * @Author: linqibin
 * @Date: 2023-01-09 09:16:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-08 09:30:23
 * @Description: 集成系统-客流统计-历史客流数据
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import { useEffect, useMemo, useState } from 'react'
import Tabs from './tabs'
import { useApi } from '@/hooks'
import { useColor } from './hook'
import { genHtml } from '@/components/charts/basicTooltip'

const tabs = [
  {
    value: 0,
    label: '本月',
  },
  {
    value: 1,
    label: '本季度',
  },
  {
    value: 2,
    label: '本年',
  },
]

const History: React.FC<{ projectId?: number }> = ({ projectId }) => {
  const {
    Flow: { useHistoryFlowApi },
  } = useApi('Integration')
  const { fetchHistoryFlow, historyFlow } = useHistoryFlowApi()

  const [active, setActive] = useState(0)

  useEffect(() => {
    if (projectId) {
      fetchHistoryFlow({ type: active, projectId })
    }
  }, [active, fetchHistoryFlow, projectId])

  const barWidth = useMemo(() => {
    return active === 1 ? 16 : 8
  }, [active])

  const color = useColor()

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        // textStyle: {
        //   align: 'left',
        // },
        // formatter: `${
        //   active > 0 ? '{b}月份' : '{b}'
        // }<br />客流：<span style="color: #EA5532;font-weight: 600;">{c}人次</span>`,
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          const { seriesName, name, value, marker } = params[0]
          return genHtml({
            title: `${active > 0 ? `${name}月份` : `${name}`}`,
            items: [
              {
                label: marker + seriesName,
                value: `${value}人次`,
              },
            ],
          })
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: color.xAxisLabel,
            // rotate: 45,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          data: historyFlow.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '单位：人次',
          nameGap: 25,
          nameTextStyle: {
            color: color.nameText,
            fontSize: 12,
            align: 'left',
          },
          // min: 5,
          minInterval: 1,
          // splitNumber: 5,
          axisLabel: {
            show: true,
            color: color.yAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.yAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: color.ySplitLine,
              type: 'dashed',
            },
          },
        },
      ],
      grid: {
        left: '2%',
        right: '2%',
        top: '18%',
        bottom: '10%',
        containLabel: true,
      },
      series: [
        {
          name: '客流',
          type: 'bar',
          barWidth: barWidth,
          data: historyFlow.yAxis,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: '#8A83ED',
              },
              {
                offset: 1,
                color: '#4F92FA',
              },
            ]),
            borderRadius: [10, 10, 0, 0],
          },
        },
      ],
    }
  }, [active, barWidth, historyFlow.xAxis, historyFlow.yAxis, color])
  return (
    <>
      {/* <div className={styles.tool}>
        <DatePicker.RangePicker style={{ width: 200 }} />
        <a className={styles.export}>导出</a>
      </div> */}
      <Tabs onChange={setActive} data={tabs} />
      <BarChart option={option} height="92%" />
    </>
  )
}

export default History
