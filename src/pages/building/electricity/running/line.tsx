/*
 * @Author: linqibin
 * @Date: 2023-01-09 09:16:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-04 10:18:03
 * @Description: 集成系统-客流统计-历史客流数据
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { useEffect, useMemo, useState } from 'react'
import Tabs from './tabs'
import { useApi } from '@/hooks'
import { Empty } from '@/components'
import { useColor } from './hook'
import { genHtml } from '@/components/charts/basicTooltip'

const tabs = [
  {
    value: 1,
    label: '当月',
  },
  {
    value: 2,
    label: '当年',
  },
]

const Line: React.FC<{ projectId: any; businessCode: string }> = ({ projectId, businessCode }) => {
  const [active, setActive] = useState(0)

  const {
    Running: { useDeviceTimeStatisticsApi },
  } = useApi('Buildings')
  const { xAxis, yData, fetchDeviceTimeStatistics } = useDeviceTimeStatisticsApi()

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchDeviceTimeStatistics({
      projectId: projectId,
      type: active,
      businessCode: businessCode,
    })
  }, [active, businessCode, fetchDeviceTimeStatistics, projectId])

  const barWidth = useMemo(() => {
    return active === 1 ? 6 : 8
  }, [active])

  const color = useColor()

  const Ydata = useMemo(() => {
    const ary: any[] = []

    yData?.forEach((item: any, idx: number) => {
      ary.push({
        name: item.name,
        type: 'line',
        barWidth: barWidth,
        data: item.data,
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        showSymbol: false,
        showAllSymbol: true,
        hoverAnimation: false,
        connectNulls: true,
        itemStyle: {
          borderRadius: [10, 10, 0, 0],
          normal: {
            // 拐点显示效果
            color:
              [
                '#A6A8FF',
                '#F78363',
                '#6199F6',
                '#6CD4E5',
                '#BFE1FF',
                '#A6A8FF',
                '#F78363',
                '#6199F6',
                '#6CD4E5',
                '#BFE1FF',
                '#A6A8FF',
                '#F78363',
                '#6199F6',
                '#6CD4E5',
                '#BFE1FF',
                '#A6A8FF',
                '#F78363',
                '#6199F6',
                '#6CD4E5',
                '#BFE1FF',
              ][idx] || '#BFE1FF',
            borderColor: '#ffffff',
            borderWidth: 2,
          },
        },
      })
    })

    return ary
  }, [barWidth, yData])

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        // textStyle: {
        //   align: 'left',
        // },
        padding: 0,
        formatter: (params: any) => {
          // let str = ''
          // params?.forEach((item: any) => {
          //   str =
          //     str +
          //     `${item?.seriesName}：<span style="color: #EA5532;font-weight: 600;">${item?.value}Kwh</span><br />`
          // })
          // return `${
          //   active === 1 ? `${params?.[0]?.axisValueLabel}号` : `${params?.[0]?.axisValueLabel}月`
          // }<br />${str}`
          return genHtml({
            title:
              active === 1
                ? `${params?.[0]?.axisValueLabel}号`
                : `${params?.[0]?.axisValueLabel}月`,
            items: params.map((item: any) => ({
              label: item?.seriesName,
              value: `${item?.value}Kwh`,
            })),
          })
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: color.xAxisLabel,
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
          splitLine: {
            show: true,
            lineStyle: {
              color: color.ySplitLine,
              type: 'dashed',
            },
          },
          data: xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '单位：Kwh',
          nameTextStyle: {
            color: color.nameText,
          },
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
            show: false,
          },
        },
      ],
      grid: {
        left: '7%',
        right: '6%',
        top: '18%',
        bottom: '15%',
        containLabel: true,
      },
      legend: {
        bottom: '4%',
        left: 'center',
        icon: 'circle',
        itemWidth: 10,
        itemHeight: 10,
        textStyle: {
          fontSize: 12,
          color: color.xAxisLabel,
        },
      },
      series: Ydata,
    }
  }, [color, xAxis, Ydata, active])

  return (
    <>
      <Tabs onChange={setActive} data={tabs} />
      {!xAxis?.length ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
          }}
        >
          <Empty width={150} />
        </div>
      ) : (
        <BarChart option={option} height="92%" />
      )}
    </>
  )
}

export default Line
