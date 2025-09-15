/*
 * @Author: liuyue
 * @Date:  2022-03-30 11:00:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-26 11:57:12
 * @Description: 安防概览-任务异常数量
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useState, useCallback, useEffect } from 'react'
import { LineChart, Pie } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import Tabs from '@/pages/community/park/overview/tabs'
import { useResize, useApi } from '@/hooks'
import { Empty } from '@/components'
import { useStyleStore } from '@store/style'
import * as echarts from 'echarts/core'

const tabs = [
  {
    value: 1,
    label: '近7天',
  },
  {
    value: 2,
    label: '近30天',
  },
]

const VideoEventStatis: React.FC = () => {
  const [type, setType] = useState(1)
  const [size] = useResize()

  const { useVideoEventAPi, useVideoEventCircleAPi } = useApi('SecurityOverview')
  const { videoEventData, fetchVideoEvent } = useVideoEventAPi() // 视频事件统计
  const { videoEventCircleData, fetchVideoEventCircle } = useVideoEventCircleAPi() // 视频事件统计-饼图

  useEffect(() => {
    fetchVideoEvent({ type })
  }, [fetchVideoEvent, type])

  useEffect(() => {
    fetchVideoEventCircle({ type })
  }, [fetchVideoEventCircle, type])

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

  const Max = useCallback((v) => {
    return Math.ceil(Math.max(...v) / 4) * 4 >= 4 ? Math.ceil(Math.max(...v) / 4) * 4 : 4
  }, [])

  const Interval = useCallback((v) => {
    return Math.ceil(Math.max(...v) / 4) >= 1 ? Math.ceil(Math.max(...v) / 4) : 1
  }, [])

  const theme = useStyleStore((state) => state.theme)

  const colorConfig = useMemo(() => {
    if (theme === 'dark') {
      return {
        xAxisLabel: '#ffffffcc',
        xAxisLine: '#264B97',
        yAxisLabel: '#ffffffcc',
        yAxisLine: '#264B97',
        ySplitLine: '#264B97',
        legendText: '#ffffffcc',
      }
    }
    return {
      xAxisLabel: '#C1C1C1',
      xAxisLine: 'rgba(103, 160, 255, 0.48)',
      yAxisLabel: '#C1C1C1',
      yAxisLine: 'rgba(103, 160, 255, 0.48)',
      ySplitLine: 'rgba(54, 102, 184, 0.16)',
      legendText: 'rgba(66, 66, 66, 1)',
    }
  }, [theme])

  const lineOption = useMemo(() => {
    return {
      grid: {
        left: '4%',
        right: '4%',
        top: '20%',
        bottom: '12%',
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
          const { name, value, seriesName, color } = params[0]

          const compositionList = videoEventData.filter((item: any) => item.xpos === name)[0]
            .composition
          const main = { label: seriesName, value: value, pointColor: color }

          const items = [main, ...compositionList]
          return genHtml({ title: name, items })
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: colorConfig.xAxisLabel,
          },
          axisLine: {
            lineStyle: {
              color: colorConfig.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          data: data.xAxis,
          name: '',
          boundaryGap: false,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: colorConfig.yAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: colorConfig.yAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: colorConfig.ySplitLine,
              type: 'dashed',
            },
          },
          name: '数量（次）',
          nameGap: 30,
          nameTextStyle: { color: colorConfig.legendText, fontSize: 12 },
          splitNumber: 4,
          max: Max(data.yAxis),
          interval: Interval(data.yAxis),
        },
      ],
      series: [
        {
          name: '视频事件',
          type: 'line',
          data: data.yAxis,
          smooth: true,
          symbol: 'emptyCircle',
          showSymbol: true, //hover才显示拐点
          showAllSymbol: true, // 所有数据点都显示出来
          symbolSize: 6,
          hoverAnimation: false, // hover的动态效果
          connectNulls: true, // 让散点全连成线
          itemStyle: {
            normal: {
              borderColor: '#ffffff',
              borderWidth: 2,
              color: 'rgba(113, 168, 253, 1)',
            },
          },
          lineStyle: {
            width: 2,
            color: 'rgba(113, 168, 253, 1)',
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(113, 168, 253, 1)',
              },
              {
                offset: 1,
                color: 'rgba(113, 168, 253, 0)',
              },
            ]),
          },
        },
      ],
      legend: {
        show: true,
        bottom: '0%',
        lineStyle: {
          width: 2,
        },
        textStyle: {
          color: colorConfig.legendText,
        },
        itemStyle: {
          normal: {
            // 拐点显示效果
            // color: colorConfig.legendText,
            borderColor: '#ffffff',
            borderWidth: 2,
          },
        },
        selectedMode: false,
      },
    }
  }, [data.xAxis, data.yAxis, Max, Interval, videoEventData, colorConfig])

  const pieTotal = useMemo(() => {
    let num = 0
    videoEventCircleData.map((item: any) => {
      num += item.value
    })
    return num
  }, [videoEventCircleData])

  const pieOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        padding: 0,
        borderWidth: 0,
        formatter: (param: any) => {
          const { name, color } = param
          const items = [
            {
              label: name,
              value:
                pieTotal === 0
                  ? '0.00%'
                  : videoEventCircleData?.filter((item: any) => item.name === name)?.[0]?.percent +
                    '%',
              pointColor: color,
            },
          ]

          return genHtml({ items })
        },
      },
      legend: {
        left: 'center',
        top: '56%',
        orient: 'vertical',
        icon: 'circle',
        itemHeight: 6,
        textStyle: {
          fontSize: 12,
          color: colorConfig.legendText,
          rich: {
            n: {
              width: 80,
              fontSize: 12,
              align: 'left',
            },
            p: {
              width: 40,
              fontSize: 12,
              align: 'right',
            },
          },
        },
        formatter: (name: any) => {
          const percent =
            pieTotal === 0
              ? '0.00%'
              : videoEventCircleData?.filter((item: any) => item.name === name)?.[0]?.percent + '%'
          return `{n|${name}}` + `{p|${percent}}`
        },
      },
      color: ['#EE683B', '#3CBFD5', '#3984F9', '#9984EC', '#F9921F', '#F46143', '#BDE472'],
      series: [
        {
          name: '',
          type: 'pie',
          radius: size > 1450 ? ['38%', '54%'] : ['30%', '43%'],
          center: ['50%', '28%'],
          label: {
            show: true,
            position: 'center',
            formatter: `{per|${pieTotal}}\n{b|事件总数} `,
            rich: {
              per: {
                fontSize: size > 1450 ? 24 : 20,
                color: colorConfig.legendText,
                fontWeight: 600,
                lineHeight: size > 1450 ? 33 : 22,
              },
              b: {
                fontSize: size > 1450 ? 12 : 10,
                color: colorConfig.yAxisLabel,
                fontWeight: 400,
              },
            },
          },
          labelLine: {
            show: false,
          },
          data: videoEventCircleData,
        },
      ],
    }
  }, [colorConfig, pieTotal, size, videoEventCircleData])

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        padding: '0 10px',
        height: 'calc(100% - 65px)',
      }}
    >
      <Tabs
        data={tabs}
        version={2}
        defaultValue={1}
        onChange={setType}
        style={{ top: -60, right: 34 }}
      />
      {data?.xAxis?.length !== 0 && <LineChart option={lineOption} height="95%" width="70%" />}
      {data?.xAxis?.length === 0 && videoEventCircleData.length !== 0 && (
        <div style={{ width: '65%', display: 'flex' }}>
          <Empty />
        </div>
      )}

      {videoEventCircleData.length !== 0 && <Pie option={pieOption} height="100%" width="30%" />}
      {videoEventCircleData.length === 0 && data?.xAxis?.length !== 0 && (
        <div style={{ width: '35%', display: 'flex' }}>
          <Empty />
        </div>
      )}

      {videoEventCircleData.length === 0 && data?.xAxis?.length === 0 && (
        <div style={{ width: '100%', display: 'flex' }}>
          <Empty />
        </div>
      )}
    </div>
  )
}
export default VideoEventStatis
