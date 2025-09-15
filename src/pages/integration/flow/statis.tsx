import { LineChart } from '@/components/charts'
import * as echarts from 'echarts/core'
import { useEffect, useMemo, useState } from 'react'
import Tabs from './tabs'
import { useApi } from '@/hooks'
import dayjs from 'dayjs'
import { Select } from '@/components'
import styles from './statis.module.less'
import { genHtml } from '@/components/charts/basicTooltip'
import { useColor } from './hook'

const Statis: React.FC<{ projectId?: number }> = ({ projectId }) => {
  const {
    Flow: { useFlowStatisApi, useAreaApi },
  } = useApi('Integration')
  const { fetchFlowStatis, flowStatis } = useFlowStatisApi()
  const { fetchAreaList, areaList } = useAreaApi()

  const [active, setActive] = useState(0)
  const [siteName, setSiteName] = useState<string>()

  useEffect(() => {
    if (projectId) {
      fetchAreaList({ projectId })
    }
  }, [fetchAreaList, projectId])

  useEffect(() => {
    if (!areaList.length) {
      return
    }
    setSiteName(areaList[0].value)
  }, [areaList])

  useEffect(() => {
    if (!siteName || !projectId) {
      return
    }
    fetchFlowStatis({ type: active, siteName, projectId })
  }, [active, fetchFlowStatis, projectId, siteName])

  const color = useColor()

  const option = useMemo(() => {
    return {
      tooltip: {
        trigger: 'axis',
        // textStyle: {
        //   align: 'left',
        // },
        // formatter: `${
        //   active === 0 ? dayjs().format('YYYY/MM/DD') + ' {b}:00' : '{b}'
        // }<br />客流：<span style="color: #EA5532;font-weight: 600;">{c}人次</span>`,
        // axisPointer: {
        //   type: 'line',
        //   lineStyle: {
        //     color: '#7AB7F9',
        //     type: 'solid',
        //   },
        // },
        axisPointer: {
          animation: false,
        },
        padding: 0,
        formatter: (params: any) => {
          const { seriesName, name, value, marker } = params[0]
          return genHtml({
            title: `${active === 0 ? dayjs().format('YYYY/MM/DD') + ` ${name}:00` : `${name}`}`,
            items: [
              {
                label: marker + seriesName,
                value: `${value}人次`,
              },
            ],
          })
        },
      },
      xAxis: [
        {
          type: 'category',
          axisLabel: {
            fontSize: 12,
            color: color.xAxisLabel,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            show: true,
            lineStyle: {
              color: color.ySplitLine,
              type: 'dashed',
            },
          },
          boundaryGap: false,
          data: flowStatis.xAxis,
        },
      ],
      yAxis: [
        {
          type: 'value',
          name: '单位：人次',
          nameGap: 25,
          nameTextStyle: {
            color: color.nameText,
            fontSize: 12,
            align: 'left',
          },
          // min: 5,
          minInterval: 1,
          axisLabel: {
            show: true,
            color: color.xAxisLabel,
            fontSize: 12,
          },
          axisLine: {
            show: true,
            lineStyle: {
              color: color.xAxisLine,
            },
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: color.ySplitLine,
              type: 'dashed',
            },
          },
        },
      ],
      grid: {
        left: '2%',
        right: '2%',
        top: '18%',
        bottom: '10%',
        containLabel: true,
      },
      series: [
        {
          name: '客流',
          type: 'line',
          smooth: true,
          symbolSize: 8,
          data: flowStatis.yAxis,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(42, 53, 218, 1)',
              },
              {
                offset: 1,
                color: 'rgba(76, 133, 223, 0.5)',
              },
            ]),
          },
          itemStyle: {
            color: '#5D9CFF',
          },
          lineStyle: {
            color: 'transparent',
          },
        },
      ],
    }
  }, [active, flowStatis.xAxis, flowStatis.yAxis, color])
  return (
    <>
      <Tabs onChange={setActive} />
      <Select
        className={styles['area-list']}
        options={areaList}
        style={{ width: 160 }}
        size="small"
        // bordered={false}
        value={siteName}
        onChange={setSiteName}
        // suffixIcon={<Icon type="dropdown" />}
      />
      <LineChart option={option} height="92%" />
    </>
  )
}

export default Statis
