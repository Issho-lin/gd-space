/*
 * @Author: liuyue
 * @Date: 2022-05-10 08:45:32
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-11 17:52:43
 * @Description: 告警统计
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo, useState } from 'react'
import { BarChart, Pie } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import Tabs from '@/pages/community/park/overview/tabs'
import { useApi, useResize } from '@/hooks'
import { Icon } from '@/components'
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
    pieColor: ['#4057BC', '#4782EF', '#EEAB34', '#F26949'],
    pielabel: '#EFEFEF',
    pielegendColor: '#EFEFEF',
    barLabelN: 'rgba(132, 143, 193, 1)',
    barLabelP: '#EFEFEF',
    barSeries: 'rgba(62, 148, 254, 1)',
    barSeriesBgc: 'rgba(55, 59, 77, 1)',
    barLabel: 'rgba(132, 143, 193, 1)',
  },
  whiter: {
    pieColor: ['#85B7D7', '#FFAD40', '#FB612A', '#F02222'],
    pielabel: '#3C3C3C',
    pielegendColor: '#3C3C3C',
    barLabelN: 'rgba(92, 140, 203, 1)',
    barLabelP: 'rgba(64, 62, 62, 1)',
    barSeries: 'rgba(240, 101, 72, 1)',
    barSeriesBgc: 'rgba(236, 236, 236, 1)',
    barLabel: '#fff',
  },
}

const AlarmStatistics: React.FC = () => {
  const { useInspectionItemInfoAPi } = useApi('BuildingOverview')
  const { alarmData, alarmTypeList, fetchInspectionItemInfo } = useInspectionItemInfoAPi() //告警统计
  const [size] = useResize()
  const [type, setType] = useState(3)

  const { buildstyle } = useStyleStore()

  useEffect(() => {
    fetchInspectionItemInfo({ type })
  }, [fetchInspectionItemInfo, type])

  const data = useMemo(() => {
    const obj = { xAxis: [] as string[], yAxis: [] as number[] }
    obj.xAxis = alarmTypeList
      .map((item: any) => {
        return item.alarmTypeName
      })
      .reverse()

    obj.yAxis = alarmTypeList
      .map((item: any) => {
        return parseFloat(item.alarmTypeRage || 0)
      })
      .reverse()

    return obj
  }, [alarmTypeList])

  const option = useMemo(() => {
    return {
      grid: {
        left: '100px',
        right: size < 1400 ? '19%' : size < 1460 ? '17%' : '12%',
        top: '6%',
        bottom: '0%',
        // containLabel: true,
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

          const items = [{ label: seriesName, value: value, pointColor: color }]
          return genHtml({ title: name, items })
        },
      },
      xAxis: [
        {
          type: 'value',
          splitLine: {
            show: false, //分隔线
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          axisPointer: {
            type: 'none',
          },
          axisLabel: {
            show: false,
          },
        },
      ],
      yAxis: [
        {
          type: 'category',
          axisLabel: {
            show: true,
            color: '#3C3C3C',
            fontSize: 14,
            formatter: function (value: any, index: any) {
              return `{n|${alarmTypeList.length - index}}` + `{p|${value}}`
            },
            rich: {
              n: {
                width: 12,
                fontSize: 12,
                align: 'left',
                color: chartsColor[buildstyle].barLabelN,
                verticalAlign: 'middle',
              },
              p: {
                width: 80,
                fontSize: 12,
                align: 'left',
                color: chartsColor[buildstyle].barLabelP,
                verticalAlign: 'middle',
              },
            },
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          data: data.xAxis,
        },
      ],
      series: [
        {
          name: '告警占比',
          type: 'bar',
          barWidth: 10,
          itemStyle: {
            color: chartsColor[buildstyle].barSeries,
          },
          data: data.yAxis,
          showBackground: true,
          backgroundStyle: {
            color: chartsColor[buildstyle].barSeriesBgc,
          },
          label: {
            show: true,
            position: 'outside',
            verticalAlign: 'middle',
            align: 'center',
            offset: [0, 2],
            color: chartsColor[buildstyle].barLabel,
            formatter: function (params: any) {
              return params.value + '%'
            },
          },
          labelLayout(params: any) {
            return {
              x: size > 1900 ? '95%' : '92%',
              y: params.rect.y + params.rect.height / 2,
            }
          },
        },
      ],
      legend: {
        show: false,
      },
    }
  }, [alarmTypeList.length, buildstyle, data.xAxis, data.yAxis, size])

  const pieTotal = useMemo(() => {
    let num = 0
    alarmData.map((item: any) => {
      num += item.value
    })
    return num
  }, [alarmData])

  const pieOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        padding: 0,
        borderWidth: 0,
        formatter: (param: any) => {
          const { name, value, color } = param
          const items = [{ label: name, value: value, pointColor: color }]
          return genHtml({ items })
        },
      },
      legend: {
        left: size < 1450 ? '54%' : '50%',
        top: 'center',
        orient: 'horizontal',
        icon: 'circle',
        itemHeight: 6,
        itemWidth: 6,
        itemGap: 16,
        width: 200,
        textStyle: {
          fontSize: 12,
          rich: {
            n: {
              width: size < 1400 ? 70 : 90,
              fontSize: 12,
              align: 'left',
              color: chartsColor[buildstyle].pielegendColor,
            },
            p: {
              width: 43,
              fontSize: 12,
              align: 'right',
              color: chartsColor[buildstyle].pielegendColor,
            },
          },
        },
        formatter: (name: any) => {
          const value = alarmData.filter((item: any) => item.name === name)[0].value
          return `{n|${name}}` + `{p|${value}}`
        },
      },
      color: chartsColor[buildstyle].pieColor,
      series: [
        {
          name: '',
          type: 'pie',
          radius: size < 1450 ? ['43%', '63%'] : ['48%', '68%'],
          center: size < 1300 ? ['20%', '50%'] : size < 1450 ? ['17%', '50%'] : ['23%', '50%'],
          label: {
            show: true,
            position: 'center',
            formatter: `{per|${pieTotal}}\n{b|${
              tabs.filter((item) => item.value === type)[0].label
            }告警} `,
            rich: {
              per: {
                fontSize: 16,
                color: chartsColor[buildstyle].pielabel,
                fontWeight: 600,
                lineHeight: 22,
              },
              b: {
                fontSize: 12,
                color: chartsColor[buildstyle].pielabel,
                fontWeight: 400,
              },
            },
          },
          labelLine: {
            show: false,
          },
          data: alarmData,
        },
      ],
    }
  }, [alarmData, buildstyle, pieTotal, size, type])

  return (
    <div style={{ position: 'relative', padding: '0 24px', width: '100%' }}>
      <Tabs data={tabs} defaultValue={3} onChange={setType} style={{ top: -18, right: 24 }} />
      <Pie option={pieOption} height={'150px'} width="100%" />
      <div className="subTitle">
        <div>告警类型排名</div>
        <div className="level">
          <Icon name="rising" color="rgba(255, 102, 0, 1)" /> TOP 5
        </div>
      </div>
      {data?.xAxis?.length !== 0 && <BarChart option={option} height="150px" width="100%" />}
      {data?.xAxis?.length === 0 && (
        <div style={{ marginTop: '10px', position: 'relative', height: '120px' }}>
          {buildstyle === 'darker' ? (
            <div className="noData">
              <img src={require('@/assets/img/ioc/empty.png')} alt="" />
              <span className="text">暂无数据</span>
            </div>
          ) : (
            <Empty />
          )}
        </div>
      )}
    </div>
  )
}
export default AlarmStatistics
