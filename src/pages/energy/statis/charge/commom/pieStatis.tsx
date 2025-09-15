/*
 * @Author: liuyue
 * @Date:  2024-12-30 17:00:53
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-13 11:09:48
 * @Description: 费用占比
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo } from 'react'
import { Pie } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import { useResize } from '@/hooks'
import { Empty } from '@/components'
import { useStyleStore } from '@store/style'

const ElectricityPieStatis: React.FC<{ data: any[] }> = ({ data }) => {
  const [size] = useResize()

  const theme = useStyleStore((state) => state.theme)

  const colorMap = useMemo(() => {
    if (theme === 'dark') {
      return {
        legend: '#ffffffc9',
        text: '#ffffffc9',
      }
    }
    return {
      legend: '#403E3E',
      text: '#403E3E',
    }
  }, [theme])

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

  const pieTotal = useMemo(() => {
    let num = 0
    data?.map((item: any) => {
      num += item.value
    })
    return num
  }, [data])

  const pieOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        padding: 0,
        borderWidth: 0,
        formatter: (param: any) => {
          const { name, color, percent } = param
          const items = [
            {
              label: name,
              value: pieTotal === 0 ? '0.00%' : percent + '%',
              pointColor: color,
            },
          ]

          return genHtml({ items })
        },
      },
      legend: {
        show: true,
        bottom: '0',
        selectedMode: true,
        textStyle: { color: colorConfig.legendText },
      },
      color: ['#71A8FD', '#76E0A4', '#A6A8FF'],
      series: [
        {
          name: '',
          type: 'pie',
          radius: size > 1450 ? ['38%', '50%'] : ['30%', '40%'],
          center: ['50%', '45%'],
          label: {
            formatter: ' {b|{b} }  {d|{d}%} ',
            borderWidth: 1,
            borderRadius: 4,
            borderColor: '#E4E4E4',
            height: size <= 1360 ? 16 : 24,
            rich: {
              b: {
                color: colorMap.text,
                fontSize: size <= 1360 ? 10 : 12,
                lineHeight: size <= 1360 ? 18 : 26,
              },
              d: {
                color: colorMap.text,
                fontSize: size <= 1360 ? 12 : 14,
                lineHeight: size <= 1360 ? 20 : 28,
                fontWeight: 600,
              },
            },
          },
          labelLine: {
            length: 10,
            length2: size <= 1360 ? 10 : size <= 1440 ? 20 : 30,
            lineStyle: { color: '#E4E4E4' },
          },
          data: data,
        },
        {
          name: '',
          type: 'pie',
          radius: size > 1450 ? ['0%', '26%'] : ['0%', '16%'],
          center: ['50%', '45%'],
          label: {
            position: 'center',
            formatter: ' {b|个时段 }\n{b|占比} ',
            borderWidth: 0,
            rich: {
              b: {
                color: '#424242',
                fontSize: size <= 1360 ? 12 : 14,
                lineHeight: size <= 1360 ? 18 : 26,
              },
            },
          },
          emphasis: { disabled: true },
          data: [1],
          color: ['#F2F2F2'],
          tooltip: { show: false },
        },
      ],
    }
  }, [colorConfig.legendText, colorMap.text, data, pieTotal, size])

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        padding: '0 10px',
        height: '100%',
      }}
    >
      {data?.length !== 0 && <Pie option={pieOption} height="90%" width="100%" />}

      {data?.length === 0 && (
        <div style={{ width: '100%', display: 'flex' }}>
          <Empty />
        </div>
      )}
    </div>
  )
}
export default ElectricityPieStatis
