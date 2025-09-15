/*
 * @Author: liuyue
 * @Date: 2022-04-27 10:56:06
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-20 15:17:02
 * @Description: 能耗态势
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useMemo, useState, useCallback, useEffect } from 'react'
import { LineChart } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import Tabs from '@/pages/community/park/overview/tabs'
import { useApi } from '@/hooks'
import { Empty } from '@/components'
import { useStyleStore } from '@store/style'
// import { useModel } from 'umi'

const tabs = [
  {
    value: 3,
    label: '今日',
  },
  {
    value: 2,
    label: '本月',
  },
  {
    value: 1,
    label: '本年',
  },
]

const chartsColor = {
  darker: {
    axisLabel: '#848FC1',
    axisLine: '#4A4F69',
    itemStyle: '#3E94FE',
    borderColor: '#232738',
    splitLine: '#4A4F69',
  },
  whiter: {
    axisLabel: '#3C3C3C',
    axisLine: '#979797',
    itemStyle: '#EF7258',
    borderColor: '#ffffff',
    splitLine: '#DCDCDC',
  },
}

const VideoEventStatis: React.FC = () => {
  const [type, setType] = useState(3)

  const { buildstyle } = useStyleStore()

  const { useEnergyViewAPi } = useApi('BuildingOverview')
  const { energyView, FetchEnergyView } = useEnergyViewAPi()

  useEffect(() => {
    FetchEnergyView({ type, energyTypeId: 1 })
  }, [FetchEnergyView, type])

  const todayTotal = useMemo(() => {
    let total = 0
    energyView?.todayJson?.forEach((item: any) => {
      total += parseFloat(item)
    })
    return parseFloat(total.toFixed(2))
  }, [energyView?.todayJson])

  const Max = useCallback((v) => {
    return Math.ceil(Math.max(...v) / 4) * 4 >= 4 ? Math.ceil(Math.max(...v) / 4) * 4 : 4
  }, [])

  const Interval = useCallback((v) => {
    return Math.ceil(Math.max(...v) / 4) >= 1 ? Math.ceil(Math.max(...v) / 4) : 1
  }, [])

  const lineOption = useMemo(() => {
    return {
      grid: {
        left: '3%',
        right: '4%',
        top: '23%',
        bottom: '3%',
        containLabel: true,
      },
      textStyle: {
        fontSize: '95%',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0, // 默认padding重置为0
        formatter: (params: any) => {
          const { name, value, seriesName, color } = params[0]

          // const unit = type === 3 ? '时' : type === 2 ? '日' : '月'

          const items = [{ label: seriesName, value: value, pointColor: color }]
          return genHtml({ title: name, items })
        },
      },
      xAxis: [
        {
          axisLabel: {
            fontSize: 12,
            color: chartsColor[buildstyle].axisLabel,
          },
          axisLine: {
            lineStyle: {
              color: chartsColor[buildstyle].axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          type: 'category',
          data: energyView?.times,
          name: '',
          boundaryGap: false,
        },
      ],
      yAxis: [
        {
          type: 'value',
          axisLabel: {
            show: true,
            color: chartsColor[buildstyle].axisLabel,
            fontSize: 12,
          },
          axisLine: {
            lineStyle: {
              color: chartsColor[buildstyle].axisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: chartsColor[buildstyle].splitLine,
              type: 'dashed',
            },
          },
          name: 'kW·h',
          nameGap: 30,
          nameTextStyle: { color: chartsColor[buildstyle].axisLabel, fontSize: 12 },
          splitNumber: 4,
          max: Max(energyView?.todayJson || []),
          interval: Interval(energyView?.todayJson || []),
        },
      ],
      series: [
        {
          name: '能耗统计（电）',
          type: 'line',
          data: energyView?.todayJson,
          smooth: false,
          symbol: 'circle',
          showSymbol: false, //hover才显示拐点
          showAllSymbol: true, // 所有数据点都显示出来
          symbolSize: 8,
          hoverAnimation: false, // hover的动态效果
          connectNulls: true, // 让散点全连成线
          itemStyle: {
            normal: {
              // 拐点显示效果
              color: chartsColor[buildstyle].itemStyle,
              borderColor: chartsColor[buildstyle].borderColor,
              borderWidth: 2,
            },
          },
          lineStyle: {
            width: 2,
          },
        },
      ],
      legend: {
        show: false,
      },
    }
  }, [buildstyle, energyView?.times, energyView?.todayJson, Max, Interval])

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        padding: '0 10px',
        height: 'calc(100% - 32px)',
      }}
    >
      <div className="baseInfo">
        <div className="today">
          {tabs.filter((item) => item.value === type)[0].label}电耗{' '}
          <span className="num">{todayTotal}</span> kW·h
        </div>
      </div>
      <Tabs data={tabs} defaultValue={3} onChange={setType} style={{ top: 26, right: 24 }} />

      {energyView?.length !== 0 && energyView?.times && energyView?.times?.length !== 0 && (
        <LineChart option={lineOption} height="98%" width="100%" />
      )}
      {(energyView?.length === 0 || !energyView?.times || energyView?.times?.length === 0) && (
        <Empty />
      )}
    </div>
  )
}
export default VideoEventStatis
