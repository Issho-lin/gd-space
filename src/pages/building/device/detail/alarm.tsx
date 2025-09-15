/*
 * @Author: linqibin
 * @Date: 2023-11-30 09:20:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 16:11:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useParams } from 'react-router-dom'
import { useCallback, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { Form, SubTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Detail } from '@/pages/operate/alarmCenter/list/detail'
import { alarmLevelOptions } from '@/pages/operate/alarmCenter/list/const'
import { _alarmColumns } from './const'
import CloseAlarm from '@/pages/operate/alarmCenter/list/closeAlarm'
import ForwardToWork from '@/pages/operate/alarmCenter/list/forwardToWork'

const AlarmInfo: React.FC = () => {
  const {
    Alarm: { useAlarmApi },
  } = useApi('Buildings')
  const { fetchAlarmList, alarmList, total, loading } = useAlarmApi()

  const {
    Elevator: { useRemoveAlarmApi },
  } = useApi('Integration')
  const { removeAlarm, loading: removeLoading } = useRemoveAlarmApi()

  const { useAlarmToWorkOrder } = useApi('AlarmCenter')

  const { dispatchAlarmToWorkOrder, dispatchAlarmToWorkOrderStatus } = useAlarmToWorkOrder()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const { id } = useParams<{ id: string }>()

  useEffect(() => {
    if (!id) {
      return
    }
    fetchAlarmList({
      ...page,
      deviceId: +id,
    })
  }, [fetchAlarmList, page, id])

  const [detailData, setDetailData] = useState({})
  const [visible, setVisible] = useState(false)
  const [deviceId, setDeviceId] = useState<number>()

  const onDetail = (record: any) => {
    setVisible(true)
    setDeviceId(record.deviceId)
    setDetailData({
      ...record,
      alarmTime: record.alarmTime ? dayjs(record.alarmTime).format('YYYY-MM-DD HH:mm:ss') : '--',
      removeAlarmTime: record.removeAlarmTime
        ? dayjs(record.removeAlarmTime).format('YYYY-MM-DD HH:mm:ss')
        : '--',
      dealTime: record.dealTime ? dayjs(record.dealTime).format('YYYY-MM-DD HH:mm:ss') : '--',
      alarmPicUrl: record.alarmPicUrl?.map((item: string) => record.imagePath + item),
      alarmLevel: alarmLevelOptions.find((item) => item.value === record.alarmLevel)?.label ?? '--',
    })
  }

  const onCloseDetail = useCallback(() => {
    setVisible(false)
    setDetailData({})
  }, [])

  //消警
  const [alarmForm] = Form.useForm()
  const [showAlarm, setShowAlarm] = useState(false)
  const [closeAlarmId, setCloseAlarmId] = useState<any>()

  const closeFinish = useCallback(() => {
    setShowAlarm(false)
    setCloseAlarmId(undefined)
    setPage((p) => ({ ...p }))
    // onSearch()
  }, [])

  const onAlarmFinish = useCallback(
    (values) => {
      const params = {
        fireAlarmReasons: parseInt(values.alarmReasonType, 10),
        fireAlarmReasonsDesc: values.alarmReason,
        fireAlarmReasonsRemak: values.illustrate,
        id: closeAlarmId,
      }
      removeAlarm(
        {
          ...params,
        },
        () => {
          closeFinish()
        },
      )
    },
    [closeAlarmId, closeFinish, removeAlarm],
  )

  //转工单
  const [workForm] = Form.useForm()
  const [showWork, setShowWork] = useState(false)
  const [openData, setOpenData] = useState<any>()
  // const [content, setContent] = useState<string>('')

  const onSubmitForward = async (value: any) => {
    if (!openData) {
      return
    }
    const params = {
      ...value,
      projectId: openData.projectId,
      projectName: openData.projectName,
      buildingId: openData.buildingId,
      buildingName: openData.buildingName,
      floorId: openData.floorId,
      floorName: openData.floorName,
      installAddress: openData.installAddress,
      alarmData: openData.alarmData,
      alarmTime: dayjs(openData.alarmTime).format('YYYY-MM-DD HH:mm:ss'),
      alarmLevel: openData.alarmLevel,
      alarmProperty: openData.alarmProperty,
      alarmPropertyName: openData.alarmPropertyName,
      alarmThreshold: openData.alarmThreshold,
      deviceId: openData.deviceId,
      deviceCode: openData.deviceCode,
      deviceName: openData.deviceName,
      categoryId: openData.categoryId,
      categoryName: openData.categoryName,
      // content,
      alarmTypeName: openData.alarmTypeName,
      warningSource: openData.warningSource,
    }
    delete params.orderTmp
    delete params._content
    const res = await dispatchAlarmToWorkOrder.runAsync(params)
    if (!res) return
    dispatchAlarmToWorkOrderStatus.run(
      {
        id: openData.id,
        workOrderId: res,
        type: 2,
      },
      () => {
        setPage((p) => ({ ...p }))
        setShowWork(false)
      },
    )
  }

  const onActions = (type: string, record: any) => {
    switch (type) {
      case 'detail':
        onDetail(record)
        break
      case 'forwardToWork':
        setShowWork(true)
        setOpenData(record)
        workForm.resetFields()
        break
      case 'closeAlarm':
        setShowAlarm(true)
        setCloseAlarmId(record.id)
        break

      default:
        break
    }
  }
  const [columns] = useColumn({
    _columns: _alarmColumns,
    actions: ['detail', 'closeAlarm', 'forwardToWork'],
    fixed: 'right',
    onClick: onActions,
    width: 110,
    admin: true,
    disabled: (type, record: any) => {
      return (
        (type === 'closeAlarm' && record.status === 2) ||
        (type === 'forwardToWork' && record.workOrderId)
      )
    },
  })
  return (
    <>
      <SubTitle style={{ fontSize: 15, marginTop: 20, marginBottom: 20 }}>告警记录</SubTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={alarmList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <Detail
        visible={visible}
        onClose={onCloseDetail}
        detailData={detailData}
        isInvadeAlarm={false}
        deviceId={deviceId}
      />

      <CloseAlarm
        visible={showAlarm}
        onCancel={() => {
          setShowAlarm(false)
          setCloseAlarmId(undefined)
        }}
        form={alarmForm}
        onFinish={onAlarmFinish}
        confirmLoading={removeLoading}
      />

      <ForwardToWork
        id={openData?.id}
        form={workForm}
        visible={showWork}
        onCancel={() => setShowWork(false)}
        confirmLoading={dispatchAlarmToWorkOrder.loading || dispatchAlarmToWorkOrderStatus.loading}
        onFinish={onSubmitForward}
      />
    </>
  )
}
export default AlarmInfo
