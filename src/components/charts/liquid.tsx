/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 16:00:03
 * @Description: 流体图
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { BarChart } from 'echarts/charts'
import { PolarComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import 'echarts-liquidfill'

echarts.use([BarChart, PolarComponent, CanvasRenderer])

const _LiquidChart: React.FC<{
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

export default _LiquidChart
