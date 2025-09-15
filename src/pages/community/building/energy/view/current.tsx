/*
 * @Author: linqibin
 * @Date: 2022-04-28 16:37:02
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-22 10:16:56
 * @Description: 当日能耗统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon, Empty } from '@/components'
import { LineChart } from '@/components/charts'
import { useMemo } from 'react'
import styles from './current.module.less'
import { dataTip, chartsColor } from './const'
import { genHtml } from '@/components/charts/basicTooltip'
import { useMax, useInterval } from './hooks'
import { useStyleStore } from '@store/style'
// import { useModel } from 'umi'

const CurrentEnergy: React.FC<{
  totalEnergy: any
  type: any
}> = ({ totalEnergy, type }) => {
  const { buildstyle } = useStyleStore()
  const todayTotal = useMemo(() => {
    let total = 0
    totalEnergy?.todayJson?.forEach((item: any) => {
      total += parseFloat(item)
    })
    return parseFloat(total.toFixed(2))
  }, [totalEnergy])

  const beforeTotal = useMemo(() => {
    let total = 0
    totalEnergy?.beforeDayJson?.forEach((item: any) => {
      total += parseFloat(item)
    })
    return parseFloat(total.toFixed(2))
  }, [totalEnergy])

  const rate = useMemo(() => {
    const types =
      todayTotal > beforeTotal ? 'rising' : todayTotal < beforeTotal ? 'falling' : 'noChange'
    const value = beforeTotal
      ? ((Math.abs(todayTotal - beforeTotal) / beforeTotal) * 100).toFixed(2) + '%'
      : '--%'

    return { type: types, value }
  }, [beforeTotal, todayTotal])

  const max = useMax(totalEnergy?.beforeDayJson, totalEnergy?.todayJson, 4)
  const interval = useInterval(totalEnergy?.beforeDayJson, totalEnergy?.todayJson, 4)

  const option = useMemo(() => {
    return {
      grid: {
        left: '2%',
        right: '2%',
        top: '17%',
        bottom: '14%',
        containLabel: true,
      },
      color: buildstyle === 'darker' ? ['#EA5532', '#45B5FF'] : ['#EF7258', '#F8A67F'],
      textStyle: {
        fontSize: '95%',
      },
      legend: {
        textStyle: {
          color: chartsColor[buildstyle].legendColor,
          fontSize: 14,
        },
        top: '0',
        right: '1%',
        itemWidth: 12,
        itemHeight: 12,
        itemGap: 60,
        icon: 'circle',
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          const items: any = []
          params.forEach((item: any) => {
            items.push({
              label: item.seriesName,
              value: item.value,
              pointColor: item.color,
            })
          })
          return genHtml({ title: params[0].name + dataTip[type].unit, items })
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
          boundaryGap: false,
          data: totalEnergy?.times,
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
          max,
          interval,
        },
      ],
      series: [
        {
          name: dataTip[type].current,
          type: 'line',
          data: totalEnergy?.todayJson,
          smooth: false,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          hoverAnimation: false,
          connectNulls: true,
          itemStyle: {
            normal: {
              borderWidth: 2,
            },
          },
          lineStyle: {
            width: 2,
          },
        },
        {
          name: dataTip[type].before,
          type: 'line',
          data: totalEnergy?.beforeDayJson,
          smooth: false,
          symbol: 'circle',
          showSymbol: false,
          showAllSymbol: true,
          symbolSize: 8,
          hoverAnimation: false,
          connectNulls: true,
          itemStyle: {
            normal: {
              borderWidth: 2,
            },
          },
          lineStyle: {
            width: 2,
          },
        },
      ],
    }
  }, [
    buildstyle,
    interval,
    max,
    totalEnergy?.beforeDayJson,
    totalEnergy?.times,
    totalEnergy?.todayJson,
    type,
  ])
  return (
    <div className={styles.current}>
      <div className={styles.statis}>
        {buildstyle === 'darker' ? (
          <img src={require('@/assets/img/community/building/energyOverDark.png')} alt="" />
        ) : (
          <img src={require('@/assets/img/community/building/img-1.png')} alt="" />
        )}

        <div className={styles.label}>{dataTip[type].current}能耗 (kW·h)</div>
        <div className={styles.data}>
          <span className={styles.num}>{todayTotal}</span>
          <i className={styles.rate}>
            {rate?.type === 'rising' && <Icon name="rising" color="rgba(240, 34, 34, 1)" />}
            {rate?.type === 'falling' && <Icon name="falling" color="rgba(60, 211, 51, 1)" />}
          </i>
          <span>{rate?.value}</span>
        </div>
        <div className={styles.label}>
          {dataTip[type].before}能耗 {beforeTotal} (kW·h)
        </div>
      </div>
      <div className={styles.charts}>
        {!totalEnergy?.times?.length ? (
          <Empty />
        ) : (
          <LineChart option={option} height="100%" width="100%" />
        )}
      </div>
    </div>
  )
}
export default CurrentEnergy
