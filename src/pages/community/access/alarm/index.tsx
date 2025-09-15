/*
 * @Author: linqibin
 * @Date: 2023-12-25 15:39:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:36:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import AlarmStatis from '@/pages/operate/alarmCenter/list/statis'
import SearchForm from './search'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useColumn, useTable } from '@/hooks'
import { _columns } from '@/pages/building/alarmList/const'
import dayjs from 'dayjs'
import { alarmLevelOptions } from '@/pages/operate/alarmCenter/list/const'
import { Detail } from '@/pages/operate/alarmCenter/list/detail'
import CloseAlarm from '@/pages/operate/alarmCenter/list/closeAlarm'
import ForwardToWork from '@/pages/operate/alarmCenter/list/forwardToWork'
import Main from '@/layouts/main'

interface IProps {
  categoryId: string
  subCategoryId: string
}

const AccessAlarm: React.FC<IProps> = ({
  categoryId = 'access_control',
  subCategoryId = 'face_recognition',
}) => {
  const {
    Elevator: { useFetchWarningListApi, useRemoveAlarmApi },
  } = useApi('Integration')
  const { warningList, total, fetchWarningList, loading } = useFetchWarningListApi()

  const { removeAlarm, loading: removeLoading } = useRemoveAlarmApi()

  const { useAlarmToWorkOrder } = useApi('AlarmCenter')

  const { dispatchAlarmToWorkOrder, dispatchAlarmToWorkOrderStatus } = useAlarmToWorkOrder()

  const { useAccessAlarmApi } = useApi('AccessAlarm')
  const { exportAccessAlarm, loading: exportLoading } = useAccessAlarmApi()

  const [searchForm] = Form.useForm()

  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(searchForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  useEffect(() => {
    fetchWarningList({
      ...page,
      ...filters,
      categoryId,
      subCategoryId,
      projectIds: filters.projectIds ? [filters.projectIds] : undefined,
    })
  }, [categoryId, fetchWarningList, filters, page, subCategoryId])

  const handleExport = () => {
    exportAccessAlarm({ ...filters, categoryId, subCategoryId })
  }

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
    onSearch()
  }, [onSearch])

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

  const handleAction = (type: string, record: any) => {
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
    _columns,
    actions: ['detail', 'closeAlarm', 'forwardToWork'],
    fixed: 'right',
    onClick: handleAction,
    width: 110,
    disabled: (type, record: any) => {
      return (
        (type === 'closeAlarm' && record.status === 2) ||
        (type === 'forwardToWork' && record.workOrderId)
      )
    },
  })

  return (
    <Main>
      <AlarmStatis categoryId={categoryId} subCategoryId={subCategoryId} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={handleExport} loading={exportLoading}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={warningList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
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
    </Main>
  )
}
export default AccessAlarm
