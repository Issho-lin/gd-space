/*
 * @Author: linqibin
 * @Date: 2022-12-20 08:49:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 16:00:43
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, Form, Table } from '@/components'
import { useCallback, useEffect, useReducer, useState } from 'react'
import FilterForm from './filter'
import { initDetailData, _columns } from './const'
import dayjs from 'dayjs'
import { useApi, useColumn } from '@/hooks'
import DeviceDetail from '../device/detail'
import Main from '@/layouts/main'

const FireAlarm: React.FC = () => {
  const { useFireAlarmListApi } = useApi('FireAlarm')
  const { fetchFireAlarmList, alarmList, total, loading } = useFireAlarmListApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filterForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(
    () => {
      const value = filterForm.getFieldsValue()
      return {
        projectId: value?.projectId,
        searchKey: value?.searchKey,
        startTime: value?.time ? dayjs(value?.time?.[0])?.format('YYYY-MM-DD') : undefined,
        endTime: value?.time ? dayjs(value?.time?.[1])?.format('YYYY-MM-DD') : undefined,
      }
    },
    {
      projectId: filterForm.getFieldsValue()?.projectId,
      searchKey: filterForm.getFieldsValue()?.searchKey,
      startTime: filterForm.getFieldsValue()?.time
        ? dayjs(filterForm.getFieldsValue()?.time?.[0])?.format('YYYY-MM-DD')
        : undefined,
      endTime: filterForm.getFieldsValue()?.time
        ? dayjs(filterForm.getFieldsValue()?.time?.[1])?.format('YYYY-MM-DD')
        : undefined,
    },
  )

  // const onReset = useCallback(() => {
  //   filterForm.resetFields()
  //   updateFilters()
  // }, [filterForm])

  useEffect(() => {
    console.log('filters', filters)
  }, [filters])

  useEffect(() => {
    if (!filters.projectId) {
      return
    }
    fetchFireAlarmList({
      ...page,
      ...filters,
    })
  }, [fetchFireAlarmList, filters, page])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  const [showDetail, setShowDetail] = useState(false)
  const [detailData, setDetailData] = useState<
    {
      label: string
      value: string | number
    }[]
  >(initDetailData)

  const onDetail = useCallback((record: any) => {
    setShowDetail(true)
    setDetailData([
      {
        label: '项目名称',
        value: record.projectName,
      },
      {
        label: '设备名称',
        value: record.devTypeName,
      },
      {
        label: '系统名称',
        value: record.systemName,
      },
      {
        label: '设备状态',
        value: +record.devStatus,
      },
      {
        label: '设备状态描述',
        value: record.devStatusDes,
      },
      {
        label: '设备Mac',
        value: record.devMac,
      },
      {
        label: '设备ID',
        value: record.deviceId,
      },
      {
        label: '设备安装地址',
        value: record.location,
      },
      {
        label: '关联楼栋名称',
        value: record.buildingName,
      },
      {
        label: '关联楼层',
        value: record.drawingName,
      },
      {
        label: '经纬度',
        value:
          record.longitude && record.latitude ? record.longitude + ',' + record.latitude : '--',
      },
    ])
  }, [])

  const handleAction = useCallback(
    (type: string, record: any) => {
      switch (type) {
        case 'detail':
          onDetail(record)
          break

        default:
          break
      }
    },
    [onDetail],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    onClick: handleAction,
  })

  return (
    <Main>
      <NewTitle>
        <FilterForm form={filterForm} onSearch={onSearch} onReset={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={alarmList}
        onPageChange={setPage}
        rowKey={(record) => record.warnId}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        loading={loading}
      />
      <DeviceDetail visible={showDetail} data={detailData} onClose={() => setShowDetail(false)} />
    </Main>
  )
}
export default FireAlarm
