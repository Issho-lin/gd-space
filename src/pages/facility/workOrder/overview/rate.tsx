/*
 * @Author: linqibin
 * @Date: 2024-08-16 17:15:40
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-16 14:58:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import PieChart from '@/components/charts/pie'
import { useStyleStore } from '@store/style'
import { useMemo } from 'react'

interface IProps {
  data: {
    value: number
    name: string
    itemStyle?: {
      color: string
      borderRadius?: number
    }
  }[]
  title: string
}
const Rate: React.FC<IProps> = ({ data, title }) => {
  const theme = useStyleStore((state) => state.theme)

  const color = useMemo(() => {
    if (theme === 'dark') {
      return {
        text: '#ffffffc9',
      }
    }
    return {
      text: '#333333',
    }
  }, [theme])
  const total = useMemo(() => {
    return data.reduce((a, b) => a + b.value, 0)
  }, [data])
  const option = useMemo(() => {
    return {
      legend: {
        show: true,
        data: data.map((item) => item.name),
        y: 'center',
        left: '54%',
        orient: 'vertical',
        itemWidth: 12,
        itemHeight: 12,
        icon: 'rect',
        itemGap: 20,
        formatter: (name) => {
          const value = data.find((item) => item.name === name)?.value
          return `{name|${name}} {value|${value}} {percent|${
            total ? Number(Number(((value as number) / total) * 100).toFixed(2)) : 0
          }%}`
        },
        textStyle: {
          rich: {
            value: {
              fontSize: 15,
              color: color.text,
              fontWeight: 'bold',
              padding: [0, 0, 0, 14],
              fontFamily: 'Arial',
            },
            percent: {
              fontSize: 15,
              color: '#e95532',
              fontWeight: 'bold',
              padding: [0, 0, 0, 14],
              fontFamily: 'Arial',
            },
            name: {
              fontSize: 12,
              color: color.text,
            },
          },
        },
      },
      series: [
        {
          name: '任务完成率1',
          type: 'pie',
          radius: ['0', '38%'],
          center: ['40%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: true,
            position: 'center',
            formatter: () => `{value|${total}}\n{name|${title}}`,
            rich: {
              value: {
                fontSize: 20,
                color: color.text,
                fontWeight: 'bold',
                padding: [0, 0, 8, 0],
                fontFamily: 'Arial',
              },
              name: {
                fontSize: 12,
                color: color.text,
                opacity: 0.6,
              },
            },
          },
          labelLine: {
            show: false,
            length: 30,
          },
          data: [{ value: 1, itemStyle: { color: 'transparent' } }],
          silent: true,
        },
        {
          name: '任务完成率',
          type: 'pie',
          radius: ['48%', '55%'],
          center: ['40%', '50%'],
          avoidLabelOverlap: false,
          label: {
            show: false,
          },
          labelLine: {
            show: false,
            length: 30,
          },
          emptyCircleStyle: {
            color: '#f6f6f6',
          },
          showEmptyCircle: true,
          silent: true,
          data,
          // data: [
          //   { value: data, name: title, itemStyle: { color, borderRadius: 10 } },
          //   { value: 100 - data, name: '全部', itemStyle: { color: '#f6f6f6' } },
          // ],
        },
      ],
    }
  }, [color.text, data, title, total])

  return <PieChart option={option} height="calc(100% - 22px)" />
}
export default Rate
