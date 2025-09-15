/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-18 16:17:49
 * @Description: 告警列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form } from '@/components'
import FilterForm from './filter'
import { alarmLevelOptions, useColumns } from './const'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import { useApi, useColumn, useTable } from '@/hooks'
import { Detail } from './detail'
import { useCallback, useEffect, useState } from 'react'
import AreaTree from './tree'
import CloseAlarm from './closeAlarm'
// import ForwardToWork from './work'
import dayjs from 'dayjs'
import ForwardToWork from './forwardToWork'
import AlarmStatis from './statis'
import { Tabs } from 'antd'
import { useCloseAlarm } from './hooks'

const AlarmList: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const [isInvadeAlarm, setIsInvadeAlarm] = useState(true)

  const [status, setStatus] = useState('1')

  const [sorter, setSorter] = useState<{
    alarmLevelSort?: 'ASC' | 'DESC'
    alarmTimeSort?: 'ASC' | 'DESC'
  }>({})

  const [openData, setOpenData] = useState<any>()

  // 入侵告警
  const {
    InvadeAlarm: { useInvadeAlarmApi },
  } = useApi('Integration')
  const {
    fetchInvadeAlarmList,
    alarmList,
    loading: alarmLoading,
    total: alarmTotal,
    exportInvadeAlarm,
    exportLoading: alarmExportLoading,
  } = useInvadeAlarmApi()

  //其他告警
  const {
    Elevator: { useFetchWarningListApi, useExportWarningExcelApi },
  } = useApi('Integration')
  const { warningList, total, fetchWarningList, loading } = useFetchWarningListApi()
  const { exportWarningExcel, exportLoading } = useExportWarningExcelApi()

  const [categoryId, setCategoryId] = useState<string>()
  const [subCategoryId, setSubCategoryId] = useState<string>()

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [detailData, setDetailData] = useState({})

  useEffect(() => {
    const [startTime, endTime] =
      filters.rangeDate?.map((item) => dayjs(item).format('YYYY-MM-DD')) ?? []
    if (isInvadeAlarm) {
      fetchInvadeAlarmList({
        ...page,
        ...filters,
        ...sorter,
        handlingStatus: +status,
        projectId: filters.projectIds ? filters.projectIds : undefined,
        projectIds: undefined,
        startTime,
        endTime,
        rangeDate: undefined,
      })
    } else {
      fetchWarningList({
        ...page,
        ...filters,
        ...sorter,
        categoryId,
        subCategoryId,
        status: +status,
        projectIds: filters.projectIds ? [filters.projectIds] : undefined,
        alarmStartTime: startTime,
        alarmEndTime: endTime,
        rangeDate: undefined,
      })
    }
  }, [
    categoryId,
    fetchInvadeAlarmList,
    fetchWarningList,
    filters,
    isInvadeAlarm,
    page,
    sorter,
    status,
    subCategoryId,
  ])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const [visible, setVisible] = useState(false)

  const {
    onAlarmFinish,
    setCloseAlarmId,
    showAlarm,
    setShowAlarm,
    onSubmitForward,
    showWork,
    setShowWork,
    forwardLoading,
    removeLoading,
    canLoading,
  } = useCloseAlarm({
    isInvadeAlarm,
    openData,
    onCloseFinish: () => {
      onSearch()
    },
    onForwardFinish: () => {
      setPage((p) => ({ ...p }))
    },
  })

  //消警
  const [alarmForm] = Form.useForm()

  //转工单
  const [workForm] = Form.useForm()

  const [deviceId, setDeviceId] = useState<number>()

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'closeAlarm') {
        setShowAlarm(true)
        setCloseAlarmId(record.id)
        return
      }
      if (type === 'forwardToWork') {
        console.log(record)
        setShowWork(true)
        setOpenData(record)
        workForm.resetFields()
        return
      }
      if (type === 'detail') {
        console.log(record)
        setVisible(true)
        setDeviceId(record.deviceId)
        setDetailData({
          ...record,
          alarmTime: record.alarmTime
            ? dayjs(record.alarmTime).format('YYYY-MM-DD HH:mm:ss')
            : '--',
          removeAlarmTime: record.removeAlarmTime
            ? dayjs(record.removeAlarmTime).format('YYYY-MM-DD HH:mm:ss')
            : '--',
          dealTime: record.dealTime ? dayjs(record.dealTime).format('YYYY-MM-DD HH:mm:ss') : '--',
          alarmPicUrl: record.alarmPicUrl?.map((item: string) =>
            item.startsWith('http') ? item : record.imagePath + item,
          ),
          alarmLevel:
            alarmLevelOptions.find((item) => item.value === record.alarmLevel)?.label ?? '--',
        })
        return
      }
    },
    [setCloseAlarmId, setShowAlarm, setShowWork, workForm],
  )

  const [columns] = useColumn({
    _columns: useColumns(isInvadeAlarm),
    actions: ['detail', 'closeAlarm', 'forwardToWork'],
    fixed: 'right',
    onClick: handleAction,
    width: 110,
    disabled: (type, record: any) => {
      return (
        (!isInvadeAlarm && type === 'closeAlarm' && record.status === 2) ||
        (isInvadeAlarm && type === 'closeAlarm' && record.handlingStatus === 2) ||
        (type === 'forwardToWork' && record.workOrderId)
      )
    },
    renderCustom: {
      closeAlarm: (record: any) => {
        if (record.productCode === 'mq1NQCT5Wz4v') {
          return null
        }
        return <a>消警</a>
      },
    },
  })

  const onClose = useCallback(() => {
    setVisible(false)
    setDetailData({})
  }, [])

  // 导出
  const handleExport = useCallback(() => {
    const [startTime, endTime] =
      filters.rangeDate?.map((item) => dayjs(item).format('YYYY-MM-DD')) ?? []
    if (isInvadeAlarm) {
      exportInvadeAlarm({
        ...filters,
        // @ts-ignore
        handlingstatus: +status,
        projectId: filters.projectIds ? filters.projectIds : undefined,
        projectIds: undefined,
        startTime,
        endTime,
        rangeDate: undefined,
      })
    } else {
      exportWarningExcel({
        ...filters,
        categoryId,
        subCategoryId,
        status: +status,
        projectIds: filters.projectIds ? [filters.projectIds] : undefined,
        alarmStartTime: startTime,
        alarmEndTime: endTime,
        rangeDate: undefined,
      })
    }
  }, [
    filters,
    isInvadeAlarm,
    exportInvadeAlarm,
    status,
    exportWarningExcel,
    categoryId,
    subCategoryId,
  ])

  const onTreeSelect = useCallback(
    (node: any) => {
      setPage({ pageNum: 1 })
      setCategoryId(node.categoryId)
      setSubCategoryId(node.subCategoryId)
      setIsInvadeAlarm(node.key === 'invadeAlarm')
    },
    [setPage],
  )

  const onSorterChange = useCallback((_sorter: any) => {
    console.log(_sorter)
    if (_sorter.field === 'alarmLevel') {
      setSorter({
        alarmLevelSort:
          _sorter.order === 'ascend' ? 'DESC' : _sorter.order === 'descend' ? 'ASC' : undefined,
      })
    } else if (_sorter.field === 'alarmTime') {
      setSorter({
        alarmTimeSort:
          _sorter.order === 'ascend' ? 'ASC' : _sorter.order === 'descend' ? 'DESC' : undefined,
      })
    }
  }, [])

  return (
    <MainWithFixedLeft tree={<AreaTree onSelect={onTreeSelect} />} width={220}>
      {/* <DataPanel data={dataList} updata={updataStatic} /> */}
      <AlarmStatis categoryId={categoryId} subCategoryId={subCategoryId} borderless />
      <Tabs
        activeKey={status}
        onChange={(key: string) => {
          setStatus(key)
          setPage((p) => ({ ...p, pageNum: 1 }))
        }}
        items={[
          { key: '1', tabKey: '1', label: '实时告警' },
          { key: '2', tabKey: '2', label: '历史告警' },
        ]}
      />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={handleExport}
                  loading={exportLoading || alarmExportLoading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} projectOptions={projectOptions} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={isInvadeAlarm ? alarmList : warningList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={isInvadeAlarm ? alarmTotal : total}
        order
        loading={isInvadeAlarm ? alarmLoading : loading}
        onSorterChange={onSorterChange}
      />

      <Detail
        visible={visible}
        onClose={onClose}
        detailData={detailData}
        isInvadeAlarm={isInvadeAlarm}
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
        confirmLoading={removeLoading || canLoading}
      />
      <ForwardToWork
        id={openData?.id}
        form={workForm}
        visible={showWork}
        isInvadeAlarm={isInvadeAlarm}
        onCancel={() => setShowWork(false)}
        confirmLoading={forwardLoading}
        onFinish={onSubmitForward}
      />
    </MainWithFixedLeft>
  )
}
export default AlarmList
