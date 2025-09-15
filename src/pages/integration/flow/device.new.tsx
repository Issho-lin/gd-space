/*
 * @Author: linqibin
 * @Date: 2023-01-06 17:54:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-01 10:50:35
 * @Description: 集成系统-客流统计-进出口设备统计
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Pie } from '@/components/charts'
import * as echarts from 'echarts/core'
import { useEffect, useMemo, useState } from 'react'
import Tabs from './tabs'
import { useApi } from '@/hooks'
// import { randomNumArr } from '@/utils/uuid'
import { DataZoomInsideComponent } from 'echarts/components'
import Color from '@/utils/color'
import { Empty } from '@/components'
import { useColor } from './hook'
import { genHtml } from '@/components/charts/basicTooltip'

echarts.use([DataZoomInsideComponent])

const ColorStash = ['#F9906B', '#A6A8FF', '#6CD4E5', '#71A8FD', '#BFE1FF']

// const data = [{
//     name: '1号园区正大门',
//     value: 42
//   }, {
//     name: '1号园区东门',
//     value: 8
//   }, {
//     name: '3号园区侧门',
//     value: 26
//   }, {
//     name: '3号大门',
//     value: 15
//   }, {
//     name: '负1楼、负2楼侧门',
//     value: 27
//   }, {
//     name: '4号园区侧门',
//     value: 32
//   }, {
//     name: '5号园区侧门',
//     value: 32
//   }, {
//     name: '6号园区侧门',
//     value: 32
//   }, {
//     name: '7号园区侧门',
//     value: 32
//   }, {
//     name: '8号园区侧门',
//     value: 32
//   }, {
//     name: '9号园区侧门',
//     value: 32
//   }]

const Device: React.FC<{ projectId?: number }> = ({ projectId }) => {
  const {
    Flow: { useDeviceFlowApi },
  } = useApi('Integration')
  const { fetchDeviceFlow, deviceFlow } = useDeviceFlowApi()

  // const deviceFlow = useMemo(() => {
  //   return [{ value: 5, name: '一号' }, { value: 20, name: '二号' }]
  // }, [])

  const [active, setActive] = useState(0)

  useEffect(() => {
    if (projectId) {
      fetchDeviceFlow({ type: active, projectId })
    }
  }, [active, fetchDeviceFlow, projectId])

  //   useEffect(() => {
  //     console.log(deviceFlow)
  //   }, [deviceFlow])
  const color = useColor()

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        // formatter: (param: any) => {
        //   //   console.log(param)
        //   return param.marker + param.name + '：' + param.value + '（人次）' + param.percent + '%'
        // },
        padding: 0,
        formatter: (param: any) => {
          return genHtml({
            items: [
              {
                label:
                  param.marker + param.name + '：' + param.value + '（人次）' + param.percent + '%',
              },
            ],
          })
        },
      },
      legend: {
        y: 'center',
        left: '66%',
        orient: 'vertical',
        icon: 'rect',
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 15,
        textStyle: {
          fontSize: 12,
          color: color.yAxisLabel,
        },
      },
      //   color: ['#F9906B', '#76B9FD'],
      series: [
        {
          name: '',
          type: 'pie',
          radius: ['0', '70%'],
          center: ['30%', '50%'],
          label: {
            show: false,
            position: 'center',
          },
          labelLine: {
            show: false,
          },
          emphasis: {
            label: {
              show: false,
              fontSize: 16,
              fontWeight: 'bold',
              formatter: '{d}%',
            },
          },
          hoverAnimation: false,
          data: deviceFlow.map((item, index) => ({
            ...item,
            itemStyle: {
              normal: {
                color: ColorStash[index] || Color.Rgba(1),
              },
            },
          })),
        },
      ],
    }
  }, [deviceFlow, color])

  return (
    <>
      <Tabs onChange={setActive} />
      {!!deviceFlow?.length ? (
        <Pie option={option} height="92%" />
      ) : (
        <Empty style={{ height: '80%' }} />
      )}
    </>
  )
}

export default Device
