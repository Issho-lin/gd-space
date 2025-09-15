/*
 * @Author: linqibin
 * @Date: 2024-04-29 11:54:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-18 09:25:51
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import SearchForm from './search'
import Cards from './cards'
import { Form, Row } from 'antd'
import DataTable from './table'
import Calendar from './calendar'
import LineChart from './lineChart'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import dayjs from 'dayjs'
import { useApi } from '@hooks'
import type { ResMonitorDay } from '@/api/energy/overview'
import SubItemModal from './subItemModal'
import FlowChart from './flowChart'
import { Empty, SubTitle } from '@components'
import { useNavigate } from 'react-router-dom'
import { EXCEPTION_LEVEL_MAP } from '../diagnose/exception/const'

const EnergyOverview: React.FC = () => {
  const {
    useEnergyStatisApi,
    useEnergyCalendarDataApi,
    useLineChartDataApi,
    useEnergyRankApi,
    useEnergyLossApi,
    useEnergyFlowApi,
    useEnergyAnomalyApi,
  } = useApi('EnergyOverview')
  const { getStatistics, statisData, statisLoading } = useEnergyStatisApi()
  const { getMonitorDay, getMonitorMonth, monthTotalMap } = useEnergyCalendarDataApi()
  const { getMonitorLine, lineChartData } = useLineChartDataApi()
  const { getEnergyRank, rankData, rankLoading } = useEnergyRankApi()
  const { getEnergyAnomaly, anomalyData, anomalyLoading } = useEnergyAnomalyApi()
  const { getEnergyFlowChart, flowData } = useEnergyFlowApi()
  const { getEnergyLoss, energyLossData, energyLossLoading, getEnergyLossView, energyLossView } =
    useEnergyLossApi()

  const navigate = useNavigate()

  const [form] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    const dateTime = form.getFieldValue('dateTime')
    const dateType = form.getFieldValue('dateType')
    let [startTime, endTime] = dateTime?.map((item) => dayjs(item).format('YYYY-MM-DD')) ?? []
    if (dateType !== 'day') {
      startTime = dayjs(startTime).startOf(dateType).format('YYYY-MM-DD')
      endTime = dayjs(endTime).endOf(dateType).format('YYYY-MM-DD')
    }
    return {
      ...form.getFieldsValue(),
      startTime,
      endTime,
    }
  }, {})

  const [subItem, setSubItem] = useState<any>()

  const onSearch = useCallback((e) => {
    console.log('search...', e)
    getQueryParams()
    setSubItem(e)
  }, [])

  useEffect(() => {
    getStatistics({
      projectId: queryParams.projectId,
      subItemId: queryParams.subItemId,
      startTime: queryParams.startTime,
      endTime: queryParams.endTime,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  const calendarStatis = useMemo(() => {
    return {
      dayEnergy: statisData?.dayEnergy ?? '--',
      monthEnergy: statisData?.monthEnergy ?? '--',
      yearEnergy: statisData?.yearEnergy ?? '--',
    }
  }, [statisData?.dayEnergy, statisData?.monthEnergy, statisData?.yearEnergy])

  const [calendarLoading, setCalendarLoading] = useState(false)
  const [calendarData, setCalendarData] = useState<ResMonitorDay[]>([])

  const onChangeCalendarDate = useCallback(
    async (e: { mode: string; date: string }) => {
      if (!queryParams.subItemId) {
        setCalendarData([])
        return
      }
      setCalendarLoading(true)
      const params = {
        projectId: queryParams.projectId,
        subItemId: queryParams.subItemId,
        queryTime: e.date,
      }
      if (e.mode === 'month') {
        const res = await getMonitorDay(params)
        setCalendarData(res ?? [])
      } else if (e.mode === 'year') {
        const res = await getMonitorMonth(params)
        setCalendarData(res ?? ([] as any))
      }
      setCalendarLoading(false)
    },
    [getMonitorDay, getMonitorMonth, queryParams.projectId, queryParams.subItemId],
  )

  useEffect(() => {
    getMonitorLine({
      projectId: queryParams.projectId,
      subItemId: queryParams.subItemId,
      startTime: queryParams.startTime,
      endTime: queryParams.endTime,
      timeType: queryParams.dateType === 'day' ? 1 : queryParams.dateType === 'month' ? 2 : 3,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  const [showViewLoss, setShowViewLoss] = useState(false)

  const onViewLoss = useCallback(
    (sId: string) => {
      console.log(sId)
      setShowViewLoss(true)
      getEnergyLossView({
        projectId: queryParams.projectId,
        subItemId: sId as any,
        startTime: queryParams.startTime,
        endTime: queryParams.endTime,
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [queryParams],
  )

  const onViewException = useCallback(
    (record: (typeof anomalyData)[0]) => {
      navigate(`/lighting/energyManage/exception/list/${record.id}`, { state: record })
    },
    [navigate],
  )

  const columns1 = useMemo(() => {
    return [
      { key: 'key', title: '序号', width: 20 },
      { key: 'subItemName', title: '分项名称', ellipsis: true },
      { key: 'subItemTypeName', title: '分项类型', ellipsis: true },
      {
        key: 'childSubItemName',
        title: '损耗层级',
        ellipsis: true,
        render: (v: string, record: (typeof energyLossData)[0]) => (
          <a title={v} onClick={() => onViewLoss(record.subItemId)}>
            {v}
          </a>
        ),
      },
      { key: 'lossRate', title: '损耗比例' },
      { key: 'lossValue', title: '损耗量' + (subItem?.unit ? `（${subItem.unit}）` : '') },
    ]
  }, [onViewLoss, subItem?.unit])

  const columns2 = useMemo(() => {
    return [
      { key: 'key', title: '序号', width: 20 },
      { key: 'subItemName', title: '分项名称', ellipsis: true },
      { key: 'actualEnergy', title: '用能量' + (subItem?.unit ? `（${subItem.unit}）` : '') },
      { key: 'subItemTypeName', title: '分项类型', ellipsis: true },
    ]
  }, [subItem?.unit])

  const columns3 = useMemo(() => {
    return [
      { key: 'key', title: '序号', width: 20 },
      { key: 'level', title: '异常等级', render: (v: number) => EXCEPTION_LEVEL_MAP.get(v) },
      {
        key: 'content',
        title: '异常内容',
        ellipsis: true,
        render: (v: string, record: (typeof anomalyData)[0]) => (
          <a title={v} onClick={() => onViewException(record)}>
            {v}
          </a>
        ),
      },
      { key: 'workOrderProcessor', title: '处理人', ellipsis: true },
    ]
  }, [onViewException])

  useEffect(() => {
    getEnergyRank({
      projectId: queryParams.projectId,
      subItemId: queryParams.subItemId,
      startTime: queryParams.startTime,
      endTime: queryParams.endTime,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  useEffect(() => {
    getEnergyAnomaly({
      projectId: queryParams.projectId,
      subItemId: queryParams.subItemId,
      startTime: queryParams.startTime,
      endTime: queryParams.endTime,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  useEffect(() => {
    getEnergyLoss({
      projectId: queryParams.projectId,
      subItemId: queryParams.subItemId,
      startTime: queryParams.startTime,
      endTime: queryParams.endTime,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  useEffect(() => {
    getEnergyFlowChart({
      projectId: queryParams.projectId,
      subItemId: queryParams.subItemId,
      startTime: queryParams.startTime,
      endTime: queryParams.endTime,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  return (
    <Main>
      <SearchForm form={form} onSearch={onSearch} />
      <Cards data={statisData as any} subItem={subItem} loading={statisLoading} />
      <Row style={{ marginBottom: 46 }}>
        <div style={{ paddingRight: 46, flex: 1 }}>
          <DataTable
            title="分项损耗"
            columns={columns1}
            dataSource={energyLossData}
            loading={energyLossLoading}
            scroll={{ y: 216 }}
          />
          <Calendar
            startDate={queryParams.startTime}
            endDate={queryParams.endTime}
            unit={subItem?.unit}
            statis={calendarStatis}
            onChangeDate={onChangeCalendarDate}
            loading={calendarLoading}
            value={calendarData}
            monthTotalMap={monthTotalMap}
          />
        </div>
        <div style={{ width: 1, background: 'rgba(151, 151, 151, 0.18)', marginTop: 50 }} />
        <div style={{ paddingLeft: 46, flex: 1 }}>
          <DataTable
            title="用量排名"
            columns={columns2}
            dataSource={rankData}
            loading={rankLoading}
            scroll={{ y: 216 }}
          />
          <DataTable
            title="待处理异常"
            columns={columns3}
            dataSource={anomalyData}
            loading={anomalyLoading}
            scroll={{ y: 216 }}
            moreLink={`/lighting/energyManage/exception/list?backUrl=${location.pathname}`}
          />
        </div>
      </Row>
      <SubTitle>能耗分布图</SubTitle>
      {lineChartData.xAxis.length > 0 ? (
        <LineChart data={lineChartData} unit={subItem?.unit} />
      ) : (
        <Empty style={{ height: 360 }} />
      )}
      <SubTitle style={{ marginTop: 20 }}>能耗流向图</SubTitle>
      {flowData.nodes.length > 0 ? (
        <FlowChart data={flowData} />
      ) : (
        <Empty style={{ height: 360 }} />
      )}
      <SubItemModal
        visible={showViewLoss}
        onCancel={() => setShowViewLoss(false)}
        data={energyLossView}
        projectId={queryParams?.projectId}
        queryDate={queryParams?.startTime + '~' + queryParams?.endTime}
      />
    </Main>
  )
}
export default EnergyOverview
