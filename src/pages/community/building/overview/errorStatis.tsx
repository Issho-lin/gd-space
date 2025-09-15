/*
 * @Author: liuyue
 * @Date: 2022-04-27 10:56:06
 * @LastEditors: liuyue
 * @LastEditTime: 2022-04-27 11:02:06
 * @Description: 异常事件统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useState, useEffect } from 'react'
import { LineChart } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import Tabs from '@/pages/community/park/overview/tabs'
import { useApi } from '@/hooks'

const tabs = [
  {
    value: 0,
    label: '今天',
  },
  {
    value: 1,
    label: '近7天',
  },
  {
    value: 2,
    label: '近30天',
  },
]

const ErrorStatis: React.FC = () => {
  const [type, setType] = useState(1)

  const { useVideoEventAPi } = useApi('SecurityOverview')
  const { videoEventData, fetchVideoEvent } = useVideoEventAPi()

  useEffect(() => {
    fetchVideoEvent({ type: 1 })
  }, [fetchVideoEvent, type])

  const data = useMemo(() => {
    const obj = { xAxis: [] as string[], yAxis: [] as number[] }
    obj.xAxis = videoEventData.map((item: any) => {
      return item.xpos
    })
    obj.yAxis = videoEventData.map((item: any) => {
      return item.eventsNum
    })
    return obj
  }, [videoEventData])

  const lineOption = useMemo(() => {
    return {
      grid: {
        left: '3%',
        right: '3%',
        top: '26%',
        bottom: '0%',
        containLabel: true,
      },
      textStyle: {
        fontSize: '95%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0, // 默认padding重置为0
        formatter: (params: any) => {
          const { name } = params[0]
          const main = params.map((item: any) => {
            return {
              label: item.seriesName,
              value: item.value,
              pointColor: item.color,
            }
          })
          return genHtml({ title: name, items: [...main] })
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: '#3C3C3C',
          },
          axisLine: {
            lineStyle: {
              color: '#979797',
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          data: data.xAxis,
          name: '',
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: '#3C3C3C',
            fontSize: 12,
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
              color: '#DCDCDC',
              type: 'dashed',
            },
          },
          name: '',
          nameGap: 30,
          nameTextStyle: { color: '#3C3C3C', fontSize: 12 },
          splitNumber: 4,
        },
      ],
      series: [
        {
          name: '轻微',
          type: 'bar',
          color: '#85B7D7',
          barWidth: 12,
          emphasis: {
            focus: 'series',
          },
          data: [320, 332, 301, 334, 390, 200, 300],
        },
        {
          name: '中等',
          type: 'bar',
          color: '#FFAD65',
          barWidth: 12,
          emphasis: {
            focus: 'series',
          },
          data: [220, 182, 191, 234, 290, 380, 280],
        },
        {
          name: '严重',
          type: 'bar',
          color: '#F76C4A',
          barWidth: 12,
          emphasis: {
            focus: 'series',
          },
          data: [150, 232, 201, 154, 190, 200, 250],
        },
        {
          name: '非常严重',
          type: 'bar',
          color: '#EE3434',
          barWidth: 12,
          emphasis: {
            focus: 'series',
          },
          data: [98, 77, 101, 99, 40, 200, 100],
        },
      ],
      legend: {
        show: true,
        top: '6%',
        left: '2%',
        icon: 'circle',
        itemHeight: 6,
        itemWidth: 6,
      },
    }
  }, [data.xAxis])

  return (
    <div style={{ position: 'relative', display: 'flex', padding: '0 10px' }}>
      <Tabs data={tabs} defaultValue={1} onChange={setType} style={{ top: 20, right: 34 }} />
      <LineChart option={lineOption} height="340px" width="60%" />
    </div>
  )
}
export default ErrorStatis
