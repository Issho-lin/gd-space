/*
 * @Author: linqibin
 * @Date: 2024-07-01 10:58:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-18 09:29:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { NewTitle, Table } from '@components'
import SearchForm from './search'
import { Form } from 'antd'
import { useEffect, useReducer, useRef, useState } from 'react'
import { _columns } from './const'
import { useApi, useColumn } from '@hooks'
import CloseAlarm from '@/pages/operate/alarmCenter/list/closeAlarm'
import InitiateWorkOrder from './initiateWorkOrder'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
// import { BUSINESS_CODE_ENUM } from '@/pages/facility/workOrder/common/const'

const ExceptionList: React.FC = () => {
  const { useEnergyExceptionApi, useEnergyWorkOrderApi } = useApi('EnergyException')
  const {
    getEnergyExceptionList,
    pageData,
    pageLoading,
    pageTotal,
    removeAlarm,
    removeAlarmLoading,
  } = useEnergyExceptionApi()
  const { createEnergyExceptionWorkOrder, createLoading, updateLoading, updateWorkOrderId } =
    useEnergyWorkOrderApi()

  const navigate = useNavigate()

  const [form] = Form.useForm()

  // const { query } = useLocation<{ backUrl: string }>()

  const [queryParams, getQueryParams] = useReducer(() => {
    const { time, ...rest } = form.getFieldsValue()
    const [anomalyStartTime, anomalyEndTime] =
      time?.map((item) => dayjs(item).format('YYYY-MM-DD')) ?? []
    return { anomalyStartTime, anomalyEndTime, ...rest }
  }, {})

  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    getEnergyExceptionList({
      ...queryParams,
      ...page,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, queryParams])

  const currentItem = useRef<(typeof pageData)[0]>()

  //消警
  const [alarmForm] = Form.useForm()
  const [showAlarm, setShowAlarm] = useState(false)

  const onSubmitCloseAlarm = (data) => {
    if (!currentItem.current) {
      return
    }
    removeAlarm(
      {
        id: currentItem.current.id,
        removeAlarmReason: data.alarmReasonType,
        alarmReason: data.alarmReason ?? '',
        alarmDesc: data.illustrate,
      },
      () => {
        setPage((p) => ({ ...p }))
        setShowAlarm(false)
      },
    )
  }

  // 发起工单
  const [workOrderForm] = Form.useForm()
  const [showWorkOrder, setShowWorkOrder] = useState(false)
  const [imagePath, setImagePath] = useState('')

  const onSubmitWorkOrder = async (data) => {
    console.log(data)
    if (!currentItem.current) {
      return
    }
    const workOrderId = await createEnergyExceptionWorkOrder({
      ...data,
      projectId: currentItem.current.projectId,
      projectName: currentItem.current.projectName,
      meterSpace: currentItem.current.meterSpace,
      sceneName: currentItem.current.sceneName,
      attachmentList: data.attachmentList
        ? data.attachmentList.map((item) => ({ fileName: item, filePath: item }))
        : undefined,
    })
    if (!workOrderId) return
    updateWorkOrderId({ id: currentItem.current?.id, workOrderId }, () => {
      setPage((p) => ({ ...p }))
      setShowWorkOrder(false)
    })
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'manualRecover', 'initiateWorkOrder'],
    width: 160,
    fixed: 'right',
    disabled: (actionType, record: (typeof pageData)[0]) => {
      return (
        (actionType === 'manualRecover' && record.status === 0) ||
        (actionType === 'initiateWorkOrder' && !!record.workOrderId)
      )
    },
    onClick: (actionType, record: (typeof pageData)[0]) => {
      if (actionType === 'detail') {
        navigate(location.pathname + '/' + record.id, { state: record })
      } else if (actionType === 'initiateWorkOrder') {
        setShowWorkOrder(true)
        workOrderForm.setFieldValue('content', record.content)
        currentItem.current = record
        setImagePath(record.imagePath)
      } else if (actionType === 'manualRecover') {
        setShowAlarm(true)
        currentItem.current = record
      }
    },
  })

  return (
    <Main>
      <NewTitle>
        <SearchForm form={form} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={pageData}
        loading={pageLoading}
        total={pageTotal}
        order
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <CloseAlarm
        visible={showAlarm}
        onCancel={() => {
          setShowAlarm(false)
        }}
        form={alarmForm}
        confirmLoading={removeAlarmLoading}
        onFinish={onSubmitCloseAlarm}
      />
      <InitiateWorkOrder
        form={workOrderForm}
        visible={showWorkOrder}
        onCancel={() => setShowWorkOrder(false)}
        onFinish={onSubmitWorkOrder}
        confirmLoading={createLoading || updateLoading}
        imagePath={imagePath}
      />
    </Main>
  )
}
export default ExceptionList
