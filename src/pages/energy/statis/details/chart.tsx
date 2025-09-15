/*
 * @Author: linqibin
 * @Date: 2024-07-18 10:34:58
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-27 16:35:16
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { BarChart } from '@/components/charts'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useColor } from '../../overview/mindMap/const'
import Tool from './tool'
import type { EChartsType } from 'echarts'
import { downloadImage } from '@/utils/file'

interface IP {
  themeColor?: string
  name: string
  xData: string[]
  data: string[]
  unit: string
  subItemName?: string
}

const Chart: React.FC<IP> = ({ themeColor = '#619bf3', name, xData, data, unit, subItemName }) => {
  const color = useColor()

  const basicOption = useMemo(() => {
    return {
      title: {
        text: `{a|${' '}}{b|${name}（${unit}）}`,
        top: '0',
        textStyle: {
          rich: {
            a: {
              height: 15,
              width: 4,
              backgroundColor: '#ea5532',
            },
            b: {
              fontSize: 16,
              fontWeight: 600,
              padding: 8,
              color: color.legendText,
            },
          },
        },
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      legend: {
        data: [subItemName],
        x: 'center',
        top: '10%',
        icon: 'circle',
        itemWidth: 8,
        itemHeight: 8,
        textStyle: {
          color: color.legendText,
        },
      },
      grid: {
        left: '5%',
        right: '5%',
        top: '20%',
        containLabel: true,
      },
      color: [themeColor],
      xAxis: [
        {
          type: 'category',
          data: xData,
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
        },
      ],
      yAxis: [
        {
          type: 'value',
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
      series: [],
    }
  }, [color, name, themeColor, xData, unit, subItemName])

  const barOption = useMemo(() => {
    return {
      ...basicOption,
      //   color: ['#619bf3'],
      series: [
        {
          name: subItemName,
          type: 'bar',
          barGap: 0,
          barWidth: 12,
          emphasis: {
            focus: 'series',
          },
          data,
        },
      ],
    }
  }, [basicOption, data, subItemName])

  const lineOption = useMemo(() => {
    return {
      ...basicOption,
      // color: ['#7978ff'],
      series: [
        {
          name: subItemName,
          type: 'line',
          smooth: true,
          showSymbol: false,
          emphasis: {
            focus: 'series',
          },
          data,
        },
      ],
    }
  }, [basicOption, data, subItemName])

  const [chartType, setChartType] = useState<'bar' | 'line'>('bar')

  const instance = useRef<EChartsType>()

  useEffect(() => {
    if (chartType === 'bar') {
      instance.current?.setOption(barOption)
    } else {
      instance.current?.setOption(lineOption)
    }
  }, [barOption, chartType, lineOption])

  const onTool = (e) => {
    console.log(e, name)
    if (e === 'bar' || e === 'line') {
      setChartType(e)
    } else if (e === 'refresh') {
      instance.current?.clear()
      if (chartType === 'bar') {
        instance.current?.setOption(barOption)
      } else {
        instance.current?.setOption(lineOption)
      }
    } else {
      const dataUrl = instance.current?.getDataURL()
      downloadImage(dataUrl, `用能曲线图_${name}.png`)
    }
  }

  return (
    <div style={{ position: 'relative' }}>
      <Tool onClick={onTool} />
      <BarChart
        option={basicOption}
        height="400px"
        width="100%"
        getInstance={(e) => {
          instance.current = e
        }}
      />
    </div>
  )
}
export default Chart
