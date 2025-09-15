/*
 * @Author: linqibin
 * @Date: 2024-06-18 15:12:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-15 09:07:57
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { EnergyOverview } from '@/api/energy'
import { hexToRgb } from '@/utils/color'
import { useStyleStore } from '@store/style'
import { useRequest } from 'ahooks'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'

export function useEnergyStatisApi() {
  const {
    run: getStatistics,
    data: statisData,
    loading: statisLoading,
  } = useRequest(
    async (params: EnergyOverview.ReqStatistics) => {
      if (!params.subItemId) {
        console.log('---')
        return null
      }
      const res = await EnergyOverview.getStatisticsApi(params)
      if (res.code === 200) {
        return res.data
      }
      return null
    },
    { manual: true },
  )

  return { getStatistics, statisData, statisLoading }
}

export function useEnergyCalendarDataApi() {
  const {
    runAsync: getMonitorDay,
    data: dayData,
    loading: dayLoading,
  } = useRequest(
    async (params: EnergyOverview.ReqMonitorDay) => {
      if (!params.subItemId) {
        return []
      }
      const res = await EnergyOverview.getMonitorDayApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        return data
      }
    },
    { manual: true },
  )

  const [monthTotalMap, setMonthTotalMap] = useState<Map<string, string>>(new Map())

  const {
    runAsync: getMonitorMonth,
    data: monthData,
    loading: monthLoading,
  } = useRequest(
    async (params: EnergyOverview.ReqMonitorDay) => {
      if (!params.subItemId) {
        return []
      }
      const res = await EnergyOverview.getMonitorMonthApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        return data
          .map((item) => {
            setMonthTotalMap((pre) => {
              pre.set(
                dayjs(params.queryTime + '-' + item.month).format('YYYY-MM'),
                item.actualEnergy,
              )
              return new Map(pre)
            })
            return item.days
          })
          .flat()
      }
    },
    { manual: true },
  )

  return {
    getMonitorDay,
    getMonitorMonth,
    monthTotalMap,
    dayData,
    dayLoading,
    monthData,
    monthLoading,
  }
}

export function useLineChartDataApi() {
  const defaultData = {
    xAxis: [],
    planEnergy: [],
    actualEnergy: [],
    deviationEnergy: [],
  }
  const {
    run: getMonitorLine,
    data: lineChartData = defaultData,
    loading: lineChartLoading,
  } = useRequest(
    async (params: EnergyOverview.ReqMonitorLine) => {
      if (!params.subItemId) {
        return defaultData
      }
      const res = await EnergyOverview.getMonitorLineApi(params)
      const { code, data } = res
      if (code === 200) {
        const xAxis: string[] = [],
          planEnergy: string[] = [],
          actualEnergy: string[] = [],
          deviationEnergy: string[] = []
        data.forEach((item) => {
          xAxis.push(item.dayTime)
          planEnergy.push(item.planEnergy)
          actualEnergy.push(item.actualEnergy)
          deviationEnergy.push(item.deviationEnergy)
        })
        return {
          xAxis,
          planEnergy,
          actualEnergy,
          deviationEnergy,
        }
      }
      return defaultData
    },
    { manual: true },
  )

  return { getMonitorLine, lineChartData, lineChartLoading }
}

export function useEnergyRankApi() {
  const {
    run: getEnergyRank,
    loading: rankLoading,
    data: rankData = [],
  } = useRequest(
    async (params: EnergyOverview.ReqEnergyRank) => {
      if (!params.subItemId) {
        return []
      }
      const res = await EnergyOverview.getEnergyRankApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        return data.map((item, index) => ({ ...item, key: index + 1 }))
      }
      return []
    },
    { manual: true },
  )
  return { getEnergyRank, rankLoading, rankData }
}

export function useEnergyLossApi() {
  const {
    run: getEnergyLoss,
    data: energyLossData = [],
    loading: energyLossLoading,
  } = useRequest(
    async (params: EnergyOverview.ReqEnergyLossView) => {
      if (!params.subItemId) {
        return []
      }
      const res = await EnergyOverview.getEnergyLossApi(params)
      const { code, data } = res
      if (code === 200) {
        return data.map((item, index) => ({ ...item, key: index + 1 }))
      }
      return []
    },
    { manual: true },
  )

  const { run: getEnergyLossView, data: energyLossView = null } = useRequest(
    async (params: EnergyOverview.ReqEnergyLossView) => {
      const res = await EnergyOverview.getEnergyLossViewApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        return data
      }
      return null
    },
    { manual: true },
  )

  return { getEnergyLoss, energyLossData, energyLossLoading, getEnergyLossView, energyLossView }
}

export type NodeType = {
  name: string
  value: string
  unit: string
  itemStyle: { color: string }
  label: {
    position: 'left' | 'right'
    textStyle: { fontSize: number; color: string }
    formatter: () => string
  }
}

export type LinkType = {
  source: string
  target: string
  value: string
  unit: string
  sourceValue: string
  targetValue: string
}

function generateRgbItem(r: number, offset: number) {
  if (r + offset < 255) {
    return r + offset
  }
  return Math.floor(Math.floor(Math.random() * (255 - r + 1)) + r)
}

function generateRgb(hex: string, offset: number) {
  const { r, g, b, a } = hexToRgb(hex)
  console.log(r, g, b)
  return {
    r: generateRgbItem(+r, offset),
    g: generateRgbItem(+g, offset),
    b: generateRgbItem(+b, offset),
    a,
  }
}

function bfs(root: EnergyOverview.ResEnergyFlowChart, textColor: string) {
  if (root === null) {
    return { nodes: [], links: [] }
  }

  const queue: EnergyOverview.ResEnergyFlowChart[] = []
  const nodes: NodeType[] = []
  const links: LinkType[] = []
  const color = root.modelColor
  queue.push({ ...root, level: 0, index: 0, parentName: '' })

  while (queue.length > 0) {
    const current = queue.shift()
    if (current) {
      const offset = (current.level + current.index) * 25
      const { r, g, b, a } = generateRgb(color, offset)
      console.log(r, g, b)
      nodes.push({
        name: current.subItemName,
        value: current.energyConsumption,
        unit: current.basicUnit,
        itemStyle: {
          color: `rgba(${r}, ${g}, ${b}, ${a})`,
        },
        label: {
          position: current.level === 0 ? 'right' : 'left',
          textStyle: { fontSize: 12, color: textColor },
          formatter: () => {
            return current.level === 0
              ? current.subItemName
              : `${current.subItemName} ${current.firstRate}`
          },
        },
      }) // 存储当前节点的值
      if (current.parentName) {
        const parentValue = Number(current.parentValue) > 0 ? Number(current.parentValue) : 1
        links.push({
          source: current.parentName,
          target: current.subItemName,
          value:
            Number(current.energyConsumption) > 0
              ? current.energyConsumption
              : `${parentValue * 0.001 * 0.01}`,
          unit: current.basicUnit,
          targetValue: current.energyConsumption,
          sourceValue: current.parentValue,
        })
      }
      if (current.children) {
        for (let i = 0; i < current.children.length; i++) {
          queue.push({
            ...current.children[i],
            level: current.level + 1,
            index: i,
            parentName: current.subItemName,
            parentValue: current.energyConsumption,
          })
        }
      }
    }
  }
  return { nodes, links } // 返回所有节点的值的数组
}

export function useEnergyFlowApi() {
  const theme = useStyleStore((state) => state.theme)

  const { run: getEnergyFlowChart, data } = useRequest(
    async (params: EnergyOverview.ReqEnergyFlowChart) => {
      if (!params.subItemId) {
        return null
      }
      const res = await EnergyOverview.getEnergyFlowChartApi(params)
      if (res.code === 200) {
        console.log(res.data)
        return res.data
      }
      return null
    },
    { manual: true },
  )

  const flowData = useMemo(() => {
    if (!data) {
      return { nodes: [], links: [] }
    }
    return bfs(data, theme === 'light' ? '#666666' : '#ffffff')
  }, [data, theme])

  useEffect(() => {
    console.log(flowData)
  }, [flowData])

  return { getEnergyFlowChart, flowData }
}

export function useEnergyAnomalyApi() {
  const {
    run: getEnergyAnomaly,
    loading: anomalyLoading,
    data: anomalyData = [],
  } = useRequest(
    async (params: EnergyOverview.ReqEnergyAnomaly) => {
      if (!params.subItemId) {
        return []
      }
      const res = await EnergyOverview.getEnergyAnomalyApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        return data.map((item, index) => ({ ...item, key: index + 1 }))
      }
      return []
    },
    { manual: true },
  )
  return { getEnergyAnomaly, anomalyLoading, anomalyData }
}
