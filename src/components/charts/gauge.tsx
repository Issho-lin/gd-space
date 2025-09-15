/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 08:56:17
 * @Description: 仪表盘
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { GaugeChart, CustomChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DatasetComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

echarts.use([
  GaugeChart,
  CustomChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  DatasetComponent,
  CanvasRenderer,
])

const _GaugeChart: React.FC<{
  option: any
  height: string
  width?: string
  getInstance?: (instance: any) => void
}> = ({ option, height, width = '100%', getInstance }) => {
  return (
    <ReactEChartsCore
      echarts={echarts}
      option={option}
      notMerge={true}
      lazyUpdate={true}
      ref={(e) => {
        e?.getEchartsInstance().resize()
        getInstance?.(e?.getEchartsInstance())
      }}
      style={{
        height,
        width
      }}
    />
  )
}
export default _GaugeChart
