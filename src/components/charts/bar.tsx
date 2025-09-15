/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-21 09:16:52
 * @Description: 柱状图
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { BarChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  DatasetComponent,
  TransformComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

echarts.use([
  BarChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
  DatasetComponent,
  TransformComponent,
  CanvasRenderer,
])

const _BarChart: React.FC<{
  option: any
  height: string
  width?: string
  getInstance?: (instance: any) => void
  onEvents?: any
}> = ({ option, height, width = '100%', getInstance, onEvents }) => {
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
      onEvents={onEvents}
      style={{
        height,
        width,
      }}
    />
  )
}

export default _BarChart
