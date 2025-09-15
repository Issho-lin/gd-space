/*
 * @Author: linqibin
 * @Date: 2023-02-03 15:55:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 15:01:12
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Pie } from '@/components/charts'
import { useMemo } from 'react'
import { cfz } from '@/components/charts/tool'
import Color from '@/utils/color'
import { take, takeRight } from 'lodash-es'

// const data = [
//   {
//     name: '人脸门禁',
//     value: 10,
//   },
//   {
//     name: '摄像头',
//     value: 9,
//   },
//   {
//     name: '巡更设备',
//     value: 8,
//   },
//   {
//     name: '入侵探测器',
//     value: 7,
//   },
//   {
//     name: '道闸',
//     value: 6,
//   },
// ]

const color = ['#6648FF', '#4346D3', '#2D99FF', '#C9762A', '#16CEB9']

interface IP {
  data: {
    name: string
    value: number
  }[]
}

const DeviceType: React.FC<IP> = ({ data }) => {
  const total = useMemo(() => {
    console.log(data)
    if (!data) {
      return 0
    }
    return data.reduce((a, b) => a + b.value, 0)
  }, [data])
  const formatData = useMemo(() => {
    const sortList = data.sort((a, b) => a.value - b.value)
    if (data.length <= 5) {
      return sortList
    }
    const others = take(sortList, data.length - 4)
    const otherItem = {
      name: '其它',
      value: others.reduce((a, b) => a + b.value, 0),
      includes: others,
    }
    const all = [otherItem, ...takeRight(sortList, 4)]
    return all.sort((a, b) => a.value - b.value)
  }, [data])
  const valueSort = useMemo(() => {
    return [...new Set(formatData.map((item) => item.value))]
  }, [formatData])
  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        confine: true,
        formatter: (params: any) => {
          if (Array.isArray(params.data.includes)) {
            return params.data.includes
              .map(
                (item: any) =>
                  params.marker +
                  item.name +
                  `<span style="margin-left:20px;font-weight:550;">${item.value}</span>`,
              )
              .join('<br>')
          }
          return (
            params.marker +
            params.name +
            `<span style="margin-left:20px;font-weight:550;">${params.data.value}</span>`
          )
        },
      },
      legend: {
        show: false,
      },
      series: [
        {
          name: '',
          type: 'pie',
          center: ['50%', '48%'],
          // roseType: 'radius',
          percentPrecision: 0,
          label: {
            show: true,
            formatter: (params: any) => {
              return `{per|${params.percent + '%'}}\n{n|${params.name}}`
            },
            rich: {
              per: {
                color: '#FFFFFF',
                fontSize: cfz(16),
              },
              n: {
                color: '#FFFFFF',
                fontSize: cfz(11),
                lineHeight: cfz(18),
              },
            },
          },
          labelLine: {
            show: true,
            length: 5,
            length2: 40,
          },
          data: formatData.reverse().map((item, idx) => ({
            ...item,
            name: item.name,
            current: valueSort.findIndex((v) => v === item.value),
            value: item.value,
            // percent: ((item.value * 100) / total).toFixed(0),
            itemStyle: {
              color: color[idx] || Color.Hex(),
            },
          })),
        },
      ],
    }
  }, [formatData, total, valueSort])
  return <Pie option={option} height="calc(100% - 3vw)" />
}
export default DeviceType
