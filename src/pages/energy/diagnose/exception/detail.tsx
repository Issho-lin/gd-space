import Main from '@/layouts/detail'
import { Descriptions, SubTitle, Table } from '@components'
import {
  EXCEPTION_LEVEL_MAP,
  EXCEPTION_OBJECT_MAP,
  EXCEPTION_TYPE_MAP,
  lossDetailColumns,
  recoverRecordColumns,
  relevanceWorkOrderColumns,
} from './const'
import { useApi, useColumn } from '@hooks'
import { useEffect, useMemo, useState } from 'react'
import type { ResEnergyExceptionList } from '@/api/energy/exception'
import { useNavigate } from 'react-router-dom'
import { WORK_ORDER_TYPE } from '@/pages/facility/workOrder/common/const'

const ExceptionDetail: React.FC = () => {
  const navigate = useNavigate()

  const { useEnergyWorkOrderApi } = useApi('EnergyException')
  const { getEnergyExceptionWorkOrderDetail, workOrderDetail } = useEnergyWorkOrderApi()

  const [data, setData] = useState<ResEnergyExceptionList>()

  useEffect(() => {
    console.log(history.state)
    if (history.state.usr) {
      setData(history.state.usr)
    }
  }, [])

  const [workOrderColumns] = useColumn({
    _columns: relevanceWorkOrderColumns,
    actions: ['detail'],
    admin: true,
    width: 120,
    fixed: 'right',
    onClick: (actionType, record: typeof workOrderDetail) => {
      if (actionType === 'detail' && data) {
        navigate(
          `/lighting/energyManage/exception/work-order/${data.workOrderId}?projectId=${data.projectId}&id=${data.workOrderId}&typeCode=${WORK_ORDER_TYPE.ENERGY_ORDER}&workCode=${record?.workCode}`,
        )
      }
    },
  })

  const showExceptionDetailColumns = useMemo(() => {
    if (data?.anomalyObj === 1) {
      return [
        {
          label: '异常对象',
          key: 'anomalyObj',
          render: (v: number) => EXCEPTION_OBJECT_MAP.get(v),
        },
        { label: '模型名称', key: 'modelName' },
        { label: '场景名称', key: 'sceneName' },
        { label: '计量空间', key: 'meterSpace' },
        { label: '异常时间', key: 'anomalyTime' },
        { label: '上报值', key: 'reportValue' },
        { label: '异常等级', key: 'level', render: (v: number) => EXCEPTION_LEVEL_MAP.get(v) },
        { label: '异常类型', key: 'type', render: (v: number) => EXCEPTION_TYPE_MAP.get(v) },
        { label: '推送层级', key: 'pushLevel' },
        { label: '通知对象', key: 'notifier' },
        { label: '异常内容', key: 'content', span: 24 },
      ]
    }
    return [
      { label: '异常对象', key: 'anomalyObj', render: (v: number) => EXCEPTION_OBJECT_MAP.get(v) },
      { label: '能源类型', key: 'energyTypeName' },
      { label: '场景名称', key: 'sceneName' },
      { label: '异常时间', key: 'anomalyTime' },
      { label: '上报值', key: 'reportValue' },
      { label: '异常等级', key: 'level', render: (v: number) => EXCEPTION_LEVEL_MAP.get(v) },
      { label: '异常类型', key: 'type', render: (v: number) => EXCEPTION_TYPE_MAP.get(v) },
      { label: '推送层级', key: 'pushLevel' },
      { label: '通知对象', key: 'notifier', span: 16 },
      { label: '异常内容', key: 'content', span: 24 },
    ]
  }, [data?.anomalyObj])

  useEffect(() => {
    if (data?.workOrderId) {
      getEnergyExceptionWorkOrderDetail({
        id: data.workOrderId,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.workOrderId])

  return (
    <Main title="详情">
      <SubTitle style={{ fontSize: 14, margin: '30px 0 20px' }}>异常详情</SubTitle>
      <Descriptions>
        {showExceptionDetailColumns.map((item) => (
          <Descriptions.Item key={item.key} label={item.label} span={item.span ?? 8}>
            {(item.render ? item.render(data?.[item.key]) : data?.[item.key]) ?? '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
      <SubTitle style={{ fontSize: 14, margin: '30px 0 20px' }}>损耗详情</SubTitle>
      <Descriptions>
        {lossDetailColumns.map((item) => (
          <Descriptions.Item key={item.key} label={item.label} span={item.span ?? 8}>
            {data?.[item.key] ?? '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
      <SubTitle style={{ fontSize: 14, margin: '30px 0 20px' }}>恢复记录</SubTitle>
      <Descriptions>
        {recoverRecordColumns.map((item) => (
          <Descriptions.Item key={item.key} label={item.label} span={item.span ?? 8}>
            {data?.[item.key] ?? '--'}
          </Descriptions.Item>
        ))}
      </Descriptions>
      <SubTitle style={{ fontSize: 14, margin: '30px 0 20px' }}>关联工单</SubTitle>
      <Table
        columns={workOrderColumns}
        dataSource={workOrderDetail ? [workOrderDetail] : []}
        pagination={false}
        order
      />
    </Main>
  )
}
export default ExceptionDetail
