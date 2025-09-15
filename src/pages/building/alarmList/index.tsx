import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import SearchForm from './searchForm'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { _columns } from './const'
import { useParams } from 'react-router-dom'
import { Detail } from '@/pages/operate/alarmCenter/list/detail'
import CloseAlarm from '@/pages/operate/alarmCenter/list/closeAlarm'
import dayjs from 'dayjs'
import { alarmLevelOptions } from '@/pages/operate/alarmCenter/list/const'
import ForwardToWork from '@/pages/operate/alarmCenter/list/forwardToWork'
import Main from '@/layouts/main'
import { SUB_TO_CATEGORY_MAP } from '../const'

const AlarmList: React.FC<{ categoryId?: string; subCategoryId?: string }> = (props) => {
  const { subCategoryId = props.subCategoryId } = useParams() as any

  const categoryId = useMemo(() => {
    return props.categoryId || SUB_TO_CATEGORY_MAP.get(subCategoryId as string)
  }, [props.categoryId, subCategoryId])
  //其他告警
  const {
    Elevator: { useFetchWarningListApi, useExportWarningExcelApi, useRemoveAlarmApi },
  } = useApi('Integration')
  const { warningList, total, fetchWarningList, loading } = useFetchWarningListApi()
  const { exportWarningExcel, exportLoading } = useExportWarningExcelApi()
  const { removeAlarm, loading: removeLoading } = useRemoveAlarmApi()

  const { useAlarmToWorkOrder } = useApi('AlarmCenter')

  const { dispatchAlarmToWorkOrder, dispatchAlarmToWorkOrderStatus } = useAlarmToWorkOrder()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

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
    })
  }, [subCategoryId, fetchWarningList, filters, page, categoryId])

  // 导出
  const handleExport = useCallback(() => {
    exportWarningExcel({
      ...filters,
      categoryId,
      subCategoryId,
    })
  }, [categoryId, exportWarningExcel, filters, subCategoryId])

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
        <SearchForm form={filterForm} onSearch={onSearch} />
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
export default AlarmList
