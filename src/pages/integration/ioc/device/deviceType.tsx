/*
 * @Author: linqibin
 * @Date: 2023-02-03 15:55:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-06 14:15:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Pie } from '@/components/charts'
import { useMemo } from 'react'
import { cfz } from '@/components/charts/tool'
import Color from '@/utils/color'
import { take, takeRight } from 'lodash-es'
import NoData from '../common/noData'

const color = ['#6648FF', '#4346D3', '#2D99FF', '#C9762A', '#16CEB9']
interface IP {
  data: {
    name: string
    value: number
  }[]
}
const DeviceType: React.FC<IP> = ({ data }) => {
  const total = useMemo(() => {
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
      title: {
        text: '设备类型分析',
        x: '4%',
        y: '5%',
        textStyle: {
          fontSize: cfz(12),
          color: '#FFFFFF',
        },
      },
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
            `<span style="margin-left:20px;font-weight:550;">${params.data.current}</span>`
          )
        },
      },
      legend: {
        show: false,
      },
      color,
      series: [
        {
          name: '',
          type: 'pie',
          center: ['50%', '55%'],
          radius: '60%',
          roseType: 'radius',
          percentPrecision: 0,
          label: {
            show: true,
            formatter: (params: any) => {
              return `{per|${params.data.percent + '%'}}\n{n|${params.name}}`
            },
            rich: {
              per: {
                color: '#FFFFFF',
                fontSize: cfz(16),
              },
              n: {
                color: '#FFFFFF',
                fontSize: cfz(12),
                lineHeight: cfz(17),
              },
            },
          },
          labelLine: {
            show: true,
            length: 5,
            // length2: 10
          },
          //data: deviceType,
          data: formatData.reverse().map((item, idx) => ({
            ...item,
            name: item.name,
            value: valueSort.findIndex((v) => v === item.value) + 10,
            current: item.value,
            percent: ((item.value * 100) / total).toFixed(0),
            itemStyle: {
              color: color[idx] || Color.Hex(),
            },
          })),
        },
      ],
    }
  }, [formatData, total, valueSort])
  return (
    <>
      {formatData?.length !== 0 && <Pie option={option} height="calc(100% - 17.2vw)" />}
      {formatData?.length === 0 && <NoData height={'calc(100% - 17.2vw)'} />}
    </>
  )
}
export default DeviceType
