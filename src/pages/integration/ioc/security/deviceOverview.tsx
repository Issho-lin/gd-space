/*
 * @Author: linqibin
 * @Date: 2023-02-03 14:47:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-17 11:16:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Pie } from '@/components/charts'
import { useMemo } from 'react'
import { cfz } from '@/components/charts/tool'
import { ceil } from 'lodash-es'

// const data = [
//   {
//     name: '在线率',
//     value: 78,
//   },
//   {
//     name: '异常率',
//     value: 12,
//   },
//   {
//     name: '离线率',
//     value: 10,
//   },
// ]

const color = ['#6084EB', '#3CBFD5', '#6458CA']

interface IP {
  data: {
    name: string
    value: number
  }[]
  online: number
}

const DeviceOverview: React.FC<IP> = ({ data, online }) => {
  const total = useMemo(() => {
    return data.reduce((a, b) => a + b.value, 0)
  }, [data])
  const option = useMemo(() => {
    const options = {
      tooltip: {
        trigger: 'item',
        confine: true,
      },
      legend: {
        left: '55%',
        top: 'center',
        orient: 'vertical',
        icon: 'circle',
        itemWidth: 6,
        itemHeight: 6,
        data: data.map((item, idx) => ({
          name: item.name,
          textStyle: { color: color[idx] },
        })),
        textStyle: {
          rich: {
            n: {
              fontSize: cfz(14),
              align: 'left',
              color: '#FFFFFF',
            },
            p: {
              fontSize: cfz(18),
              fontWeight: 600,
            },
          },
        },
        formatter: (name: any) => {
          const item = data.find((d) => d.name === name)

          const percent =
            total === 0 || !item ? '0%' : ((item.value * 100) / total).toFixed(1) + '%'
          const _percent = total === 0 || !item ? '0%' : ceil((item.value * 100) / total, 0) + '%'
          console.log(_percent)
          return `{n|${name?.replace('数', '率')}}  ` + `{p|${percent}}`
        },
      },
      color,
      series: [
        {
          name: '',
          type: 'pie',
          radius: ['45%', '62%'],
          center: ['26%', '50%'],
          percentPrecision: 0,
          label: {
            show: true,
            position: 'center',
            formatter: () => {
              return `{num|${total === 0 ? 0 : ((online * 100) / total).toFixed(1)}}{p|${'%'}}`
              // return `{num|${params.percent}}{p|${'%'}}`
            },
            rich: {
              num: {
                fontSize: cfz(25),
                color: '#FFFFFF',
                // fontWeight: 600,
                lineHeight: 22,
              },
              p: {
                fontSize: cfz(14),
                color: '#FFFFFF',
              },
            },
          },
          labelLine: {
            show: false,
          },
          data: data.map((item, idx) => ({
            ...item,
            itemStyle: {
              shadowBlur: 10,
              shadowColor: color[idx],
            },
          })),
        },
      ],
    }
    return options
  }, [data, online, total])
  return <Pie option={option} height="calc(100% - 1.875vw)" />
}
export default DeviceOverview
