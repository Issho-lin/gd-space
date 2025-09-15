/*
 * @Author: liuyue
 * @Date: 2023-04-04 14:46:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-26 16:15:39
 * @Description: 联动事件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import {
  Button,
  EventStatusSpan,
  Form,
  FuncButton,
  Modal,
  NewTitle,
  Select,
  Table,
} from '@/components'
import { useCallback, useEffect, useReducer, useState } from 'react'
import FilterForm from './filter'
import { useApi, useColumn, useFilters } from '@/hooks'
import { _columns, detailData, eventStatusOp } from './const'
import { Input } from 'antd'
import TableDetail from './table'
import dayjs from 'dayjs'
import { WORK_LEVEL_OPTIONS } from '../../const'
import Main from '@/layouts/main'

const LinkEvent: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { useEventApi, useAlarmToWorkOrder } = useApi('Event')
  const { total, eventList, loading, fetchEventList, exportEvent, handleEvent } = useEventApi()
  const { dispatchAlarmToWorkOrder, dispatchAlarmToWorkOrderStatus } = useAlarmToWorkOrder()

  //详情
  const [detailVisible, setDetailVisible] = useState(false)
  const [form] = Form.useForm()

  const onCancel = useCallback(() => {
    setDetailVisible(false)
  }, [])

  //列表
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [eventStatus, setEventStatus] = useState<number>()

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])

  const [filterForm] = Form.useForm()
  const [filters, updateFilters] = useReducer(() => {
    const { time, ...values } = filterForm.getFieldsValue()
    const [startTime, endTime] =
      time?.map((item: string) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')) ?? []
    return {
      ...values,
      startTime,
      endTime,
    }
  }, {})

  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [setPage, updateFilters])

  const onReset = () => {
    form.resetFields()
    setEventStatus(-1)
    onSearch()
  }

  useEffect(() => {
    fetchEventList({
      eventStatus: eventStatus !== -1 ? eventStatus : undefined,
      ...filters,
      ...page,
    })
  }, [eventStatus, fetchEventList, filters, page])

  //消息通知 设备执行
  const [types, setTypes] = useState('message')
  const [openData, setOpenData] = useState<any>()
  const [mOrdVisible, setMOrdVisible] = useState(false)
  const onMOrdCancel = useCallback(() => {
    setMOrdVisible(false)
    setOpenData(undefined)
  }, [])

  //转发工单
  const [showWork, setShowWork] = useState(false)
  const [workForm] = Form.useForm()

  // const onWorkSubmit = useCallback(
  //   (values: any) => {
  //     console.log(values)
  //     forwardWork(
  //       {
  //         workOrderSource: 0,
  //         workOrderTemplateId: values.workOrderTemplateId,
  //         warningInfo: {
  //           id: openData?.warningInfoId,
  //           projectId: openData?.projectId,
  //           projectName: openData?.projectName,
  //           deviceId: openData?.devId,
  //         },
  //         linkageEventId: openData?.id,
  //         picUrl: openData?.picUrl,
  //       },
  //       () => {
  //         setShowWork(false)
  //         setOpenData(undefined)
  //         onSearch()
  //       },
  //     )
  //   },
  //   [forwardWork, onSearch, openData],
  // )

  const onSubmitForward = async (value: any) => {
    const res = await dispatchAlarmToWorkOrder.runAsync({
      ...value,
      id: openData.id,
      sceneId: openData.sceneId,
      runLogId: openData.runLogId,
      sceneName: openData.sceneName,
      tenantId: openData.tenantId,
      projectId: openData.projectId,
      projectAddress: openData.projectAddress,
      projectName: openData.projectName,
      devId: openData.devId,
      deviceId: openData.deviceId,
      deviceCode: openData.deviceCode,
      deviceName: openData.deviceName,
      deviceAddress: openData.deviceAddress,
      eventStatus: openData.eventStatus,
      eventLevel: openData.eventLevel,
      eventName: openData.eventName,
      eventCode: openData.eventCode,
      eventType: openData.eventType,
      eventTypeName: openData.eventTypeName,
      eventCondition: openData.eventCondition,
      eventConditionValue: openData.eventConditionValue,
      eventConditionValueName: openData.eventConditionValueName,
      eventConditionReportedValue: openData.eventConditionReportedValue,
      eventTriggerTime: openData.eventTriggerTime,
      eventDuration: openData.eventDuration,
      eventProcessingTime: openData.eventProcessingTime,
      eventProcessingDesc: openData.eventProcessingDesc,
    })
    if (!res) return
    dispatchAlarmToWorkOrderStatus.run(
      {
        id: openData.id,
        workOrderId: res,
      },
      () => {
        setPage((p) => ({ ...p }))
        setShowWork(false)
      },
    )
  }

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'forwardWork') {
        setShowWork(true)
        setOpenData(record)
        workForm.resetFields()
        // Modal.confirm({
        //   title: '确认对该告警进行转工单？',
        //   onOk: async () => {

        //   },
        // })
        return
      }
      if (type === 'message') {
        setTypes('message')
        setMOrdVisible(true)
        setOpenData(record)
        return
      }
      if (type === 'deviceHandle') {
        setTypes('deviceHandle')
        setMOrdVisible(true)
        setOpenData(record)
        return
      }
      if (type === 'detail') {
        form.setFieldsValue(record)
        setDetailVisible(true)
        return
      }
    },
    [form, workForm],
  )

  const onStatusFilter = useCallback((v: number) => {
    console.log(v)
    setEventStatus(v)
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  const [filterColumns] = useFilters({
    _columns: [
      {
        key: 'eventStatus',
        title: '事件状态',
        ellipsis: true,
        render: (status: number) => <EventStatusSpan status={status} />,
        width: 120,
        filters: eventStatusOp,
        onFilter: onStatusFilter,
        filterVal: eventStatus,
      },
      ..._columns,
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumns,
    actions: ['forwardWork', 'message', 'deviceHandle'],
    fixed: 'right',
    onClick: handleAction,
    disabled: (type, record: any) => {
      // return type === 'forwardWork' && record.eventStatus !== 0
      return type === 'forwardWork' && record.workOrderId
    },
  })

  // 导出
  const handleExport = useCallback(() => {
    exportEvent.run({ ...filters })
  }, [exportEvent, filters])

  // 批量处理
  const [batchHandleVisible, setBatchHandleVisible] = useState(false)
  const [batchHandleForm] = Form.useForm()

  const onBatchHandleCancel = useCallback(() => {
    setBatchHandleVisible(false)
  }, [])

  const batchHandle = useCallback(() => {
    setBatchHandleVisible(true)
  }, [])

  const handleFinish = useCallback(() => {
    handleEvent.run({ ...batchHandleForm.getFieldsValue(), linkageEventIds: selectedKeys }, () => {
      setBatchHandleVisible(false)
      setSelectedKeys([])
      onSearch()
    })
  }, [batchHandleForm, handleEvent, onSearch, selectedKeys])

  useEffect(() => {
    if (!batchHandleVisible) {
      batchHandleForm.resetFields()
    }
  }, [batchHandleForm, batchHandleVisible])

  const onGetCheckboxProps = useCallback(
    (record) => ({
      disabled: record.eventStatus !== 0, //待处理状态可以选
    }),
    [],
  )
  const onRowSelect = useCallback((row, selected) => {
    if (selected) {
      setSelectedKeys((keys) => [...keys, row.id])
    } else {
      setSelectedKeys((keys) => {
        return keys.filter((k) => k !== row.id)
      })
    }
  }, [])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export', 'batchHandle']}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={handleExport}
                  loading={exportEvent.loading}
                >
                  导出
                </Button>
              ),
              batchHandle: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={batchHandle}
                  disabled={selectedKeys?.length === 0}
                >
                  批量处理
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm
          form={filterForm}
          onSearch={onSearch}
          onReset={onReset}
          projectOptions={projectOptions}
        />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={eventList}
        rowKey="id"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
        rowSelection={{
          type: 'checkbox',
          onSelect: onRowSelect,
          selectedRowKeys: selectedKeys,
          hideSelectAll: true,
          getCheckboxProps: onGetCheckboxProps,
        }}
      />

      <Modal
        open={detailVisible}
        title="详情"
        width={460}
        onCancel={onCancel}
        footer={[
          <Button key="back" onClick={onCancel}>
            关闭
          </Button>,
        ]}
      >
        <Form
          form={form}
          data={detailData}
          layout={{
            labelCol: { span: 7 },
            wrapperCol: { span: 17 },
          }}
        />
      </Modal>

      <Modal
        open={batchHandleVisible}
        title="批量处理"
        width={460}
        onCancel={onBatchHandleCancel}
        onOk={() => batchHandleForm.submit()}
        confirmLoading={handleEvent.loading}
      >
        <Form form={batchHandleForm} onFinish={handleFinish}>
          <Form.Item
            label="处理描述"
            name="eventProcessingDesc"
            rules={[{ required: true, message: '请输入处理描述' }]}
          >
            <Input.TextArea
              rows={4}
              placeholder="请输入处理描述"
              maxLength={200}
              showCount
              style={{ width: 280 }}
            />
          </Form.Item>
        </Form>
      </Modal>

      <TableDetail type={types} visible={mOrdVisible} onCancel={onMOrdCancel} data={openData} />

      {/* <ForwardWork
        form={workForm}
        onFinish={onWorkSubmit}
        visible={showWork}
        onCancel={() => {
          setShowWork(false)
          setOpenData(undefined)
        }}
        openData={openData}
      /> */}
      <Modal
        open={showWork}
        title="转工单"
        onCancel={() => setShowWork(false)}
        onOk={() => workForm.submit()}
        confirmLoading={dispatchAlarmToWorkOrder.loading || dispatchAlarmToWorkOrderStatus.loading}
      >
        <Form
          form={workForm}
          onFinish={onSubmitForward}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
        >
          <Form.Item
            name="workLevel"
            label="工单等级"
            rules={[{ required: true, message: '请选择工单等级' }]}
          >
            <Select options={WORK_LEVEL_OPTIONS} />
          </Form.Item>
        </Form>
      </Modal>
    </Main>
  )
}
export default LinkEvent
