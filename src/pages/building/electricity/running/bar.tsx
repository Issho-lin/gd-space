/*
 * @Author: linqibin
 * @Date: 2023-01-09 09:16:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-04 09:08:09
 * @Description: 集成系统-客流统计-历史客流数据
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { useEffect, useMemo, useState } from 'react'
import Tabs from './tabs'
import { useApi } from '@/hooks'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import { Empty } from '@/components'
import { useColor } from './hook'
import { genHtml } from '@/components/charts/basicTooltip'

const tabs = [
  {
    value: 0,
    label: '按月份',
  },
  {
    value: 1,
    label: '按年份',
  },
]

const Bar: React.FC<{ projectId: any }> = ({ projectId }) => {
  const [active, setActive] = useState(0)
  const [time, setTime] = useState(dayjs())
  const formatShow = useMemo(() => {
    return active === 0 ? 'YYYY年MM月' : 'YYYY年'
  }, [active])

  const format = useMemo(() => {
    return active === 0 ? 'YYYY-MM' : 'YYYY'
  }, [active])

  const {
    Running: { useTimeStatisticsApi },
  } = useApi('Buildings')
  const { xAxis, yData, fetchTimeStatistics } = useTimeStatisticsApi()

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchTimeStatistics({
      projectId: projectId,
      type: active,
      time: dayjs(time)?.format(format),
    })
  }, [active, fetchTimeStatistics, format, projectId, time])

  const color = useColor()

  const barWidth = useMemo(() => {
    return active === 0 ? 6 : 8
  }, [active])

  const Ydata = useMemo(() => {
    const ary: any[] = []

    yData?.forEach((item: any, idx: number) => {
      ary.push({
        name: item.name,
        type: 'bar',
        barWidth: barWidth,
        data: item.data,
        itemStyle: {
          color: ['#6199F6', '#6CD4E5', '#919AFE', '#BFE1FF'][idx],
          borderRadius: [10, 10, 0, 0],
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
        // formatter: (params: any) => {
        //   let str = ''
        //   params?.forEach((item: any) => {
        //     str =
        //       str +
        //       `${item?.seriesName}：<span style="color: #EA5532;font-weight: 600;">${item?.value}Kwh</span><br />`
        //   })
        //   return `${
        //     active > 0 ? `${params?.[0]?.axisValueLabel}月` : `${params?.[0]?.axisValueLabel}号`
        //   }<br />${str}`
        // },
        padding: 0,
        formatter: (params: any) => {
          return genHtml({
            title:
              active > 0 ? `${params?.[0]?.axisValueLabel}月` : `${params?.[0]?.axisValueLabel}号`,
            items: params.map((item: any) => ({
              label: item.seriesName,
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
            lineStyle: {
              color: color.ySplitLine,
              type: 'dashed',
            },
          },
        },
      ],
      grid: {
        left: '5%',
        right: '5%',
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
          color: color.yAxisLabel,
        },
      },
      series: Ydata,
    }
  }, [Ydata, active, xAxis, color])

  return (
    <>
      <DatePicker
        picker={active === 0 ? 'month' : 'year'}
        format={formatShow}
        style={{ width: 120, marginRight: 24 }}
        value={time}
        allowClear={false}
        onChange={(v) => {
          setTime(v as any)
        }}
      />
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

export default Bar
