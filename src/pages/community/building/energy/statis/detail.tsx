/*
 * @Author: liuyue
 * @Date: 2022-05-06 11:30:50
 * @LastEditors: liuyue
 * @LastEditTime: 2022-07-13 16:16:19
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Drawer, TdWithCopy, Table, FuncButton, Button } from '@/components'
import { detailMap } from './const'
import styles from './detail.module.less'
import { Col, Row } from 'antd'
import { useApi, useResize } from '@/hooks'
import cx from 'classnames'
import { useEffect, useCallback, useMemo } from 'react'
import { LineChart } from '@/components/charts'
import { genHtml } from '@/components/charts/basicTooltip'
import { Empty } from '@/components'
import { useStyleStore } from '@store/style'
// import { useModel } from 'umi'

const chartsColor = {
  darker: {
    axisLabel: '#7BA9D2',
    axisLine: '#4A4F69',
    borderColor: '#232738',
    splitLine: '#4A4F69',
    legendColor: '#7BA9D2',
  },
  whiter: {
    axisLabel: '#3C3C3C',
    axisLine: '#979797',
    borderColor: '#ffffff',
    splitLine: '#DCDCDC',
    legendColor: '#3C3C3C',
  },
}

export const Detail: React.FC<{
  visibility: boolean
  onClose: () => void
  detailId: any
  detailData: any
  select: any
  filters: any
}> = ({ visibility, onClose, detailId, select, filters, detailData }) => {
  const { buildstyle } = useStyleStore()

  const { useEnergyTableDetailAPi, useExportFocusEnergyTableAPi, useFocusEnergyTableDetailAPi } =
    useApi('BuildingEnergy')
  const { energyTableDetail, fetchEnergyTableDetail } = useEnergyTableDetailAPi()
  const { focusEnergyDetail, fetchFocusEnergyDetail } = useFocusEnergyTableDetailAPi()
  const { exportFocusEnergyTable } = useExportFocusEnergyTableAPi()
  const [size] = useResize()

  const detailInfo = useMemo(() => {
    return detailMap(filters.type || 3)
  }, [filters])

  const detailBasicData = useMemo(() => {
    return {
      ...detailData,
      deviceNum: energyTableDetail?.length,
    }
  }, [energyTableDetail, detailData])

  useEffect(() => {
    if (detailId && select === '1') {
      fetchEnergyTableDetail({
        ...filters,
        energyConfigId: detailId,
      })
    } else if (detailId && select === '2') {
      fetchFocusEnergyDetail({
        data: {
          ...filters,
          select: parseInt(select, 10),
          deviceId: detailId,
        },
      })
    }
  }, [detailId, fetchEnergyTableDetail, fetchFocusEnergyDetail, filters, select])

  const data = useMemo(() => {
    const yAxis = focusEnergyDetail?.energy
    const xAxis: any = []

    if (filters.type === 3) {
      //日
      yAxis?.forEach((_item: any, idx: number) => {
        xAxis[idx] = idx + '时'
      }, [])
    }

    if (filters.type === 2) {
      //月
      yAxis?.forEach((_item: any, idx: number) => {
        xAxis[idx] = idx + 1 + '日'
      }, [])
    }

    if (filters.type === 1) {
      //年
      yAxis?.forEach((_item: any, idx: number) => {
        xAxis[idx] = idx + 1 + '月'
      }, [])
    }

    return {
      xAxis: xAxis || [],
      yAxis: yAxis || [],
    }
  }, [filters.type, focusEnergyDetail])

  const Max = useCallback((v) => {
    return Math.ceil(Math.max(...v) / 4) * 4 >= 4 ? Math.ceil(Math.max(...v) / 4) * 4 : 4
  }, [])

  const Interval = useCallback((v) => {
    return Math.ceil(Math.max(...v) / 4) >= 1 ? Math.ceil(Math.max(...v) / 4) : 1
  }, [])

  const lineOption = useMemo(() => {
    return {
      grid: {
        left: '1%',
        right: '1%',
        top: '20%',
        bottom: '0%',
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
          data: data.xAxis,
          name: '',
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
          max: Max(data.yAxis),
          interval: Interval(data.yAxis),
        },
      ],
      series: [
        {
          name: '能耗统计（电）',
          type: 'line',
          data: data.yAxis,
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
              color: '#EF7258',
              borderColor: '#ffffff',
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
  }, [buildstyle, data.xAxis, data.yAxis, Max, Interval])

  //导出
  const exportFocusTable = useCallback(() => {
    exportFocusEnergyTable({
      data: {
        ...filters,
        select: parseInt(select, 10),
        deviceId: detailId,
      },
    })
  }, [detailId, exportFocusEnergyTable, filters, select])

  return (
    <Drawer
      visible={visibility}
      width={930}
      onClose={onClose}
      forceRender
      title={detailInfo[select]?.title}
    >
      <div>
        <div className={styles['energy-detail']}>
          <div className={styles.title} style={{ marginTop: '6px' }}>
            {detailBasicData?.[detailInfo[select]?.name]}
          </div>
          <div className={styles.content}>
            <div className={styles.info}>
              <Row gutter={[16, 14]}>
                {detailInfo[select]?.basicInfo?.map((o: any) => (
                  <Col className="gutter-row" span={12} key={o.value}>
                    <span className={styles.label}>{o.label}：</span>
                    <div className={cx(styles.value, size < 1950 ? styles.ellipsis : '')}>
                      <TdWithCopy>
                        {detailBasicData?.[o.value] || detailBasicData?.[o.value] === 0
                          ? detailBasicData?.[o.value] + ' ' + (o.unit || '')
                          : '--'}
                      </TdWithCopy>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </div>

          <div className={styles.subTitle}>
            <span className={styles.name}> {detailInfo[select]?.subTitle}</span>
            {detailInfo[select]?.operate && (
              <FuncButton
                code={['export']}
                render={{
                  export: (
                    <Button type="primary" icon="export" onClick={exportFocusTable}>
                      导出
                    </Button>
                  ),
                }}
              />
            )}
          </div>
          {detailInfo[select]?.columns && (
            <Table
              columns={detailInfo[select]?.columns}
              dataSource={energyTableDetail}
              rowKey={(record) => record.deviceId}
              order
              pagination={false}
            />
          )}
          {detailInfo[select]?.echart && (
            <>
              <div className={styles.allData}>
                总电耗 <span className={styles.num}>{focusEnergyDetail?.totalEnergy || 0}</span>{' '}
                kW·h
              </div>

              {!data?.xAxis?.length ? (
                <div style={{ marginTop: '55px' }}>
                  {' '}
                  <Empty />
                </div>
              ) : (
                <LineChart option={lineOption} height="315px" width="100%" />
              )}
            </>
          )}
        </div>
      </div>
    </Drawer>
  )
}
