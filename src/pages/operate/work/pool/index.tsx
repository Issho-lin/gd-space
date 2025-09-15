/*
 * @Author: liuyue
 * @Date: 2022-08-22 14:37:03
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-22 11:20:15
 * @Description: 工单池
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, NewTitle, Table } from '@/components'
import { useCallback, useEffect, useState } from 'react'
import { useApi, useColumn, useFilters, useTable } from '@/hooks'
import { _columns } from './const'
import FilterForm from './filter'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import Main from '@/layouts/main'

const WorkPool: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const navigate = useNavigate()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  // const { useWorkOrderApi } = useApi('Work')
  // const { total, workOrderList, fetchWorkOrderList, deleteWorkOrder } = useWorkOrderApi()

  const {
    WorkOrderMy: { useWorkOrderPages },
    WorkOrderPool: { useWorkOrderStatusList },
  } = useApi('Facility')
  const { getWorkOrderPages, total, workOrderPages, loading } = useWorkOrderPages()

  const { workOrderStatusList, getWorkOrderStatusList } = useWorkOrderStatusList({
    immediately: false,
  })

  useEffect(() => {
    getWorkOrderStatusList({
      typeCode: 'GJGD000002',
      // workflowShow: 0
    })
  }, [getWorkOrderStatusList])

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [workOrderStatus, setWorkOrderStatus] = useState<number>()

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  useEffect(() => {
    const [startTime, endTime] =
      filters?.time?.map((item: any) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')) ?? []
    getWorkOrderPages({
      businessCode: workOrderStatus === -1 ? undefined : workOrderStatus,
      ...page,
      ...filters,
      repairOrderFlag: 2,
      startTime,
      endTime,
      time: undefined,
    })
  }, [getWorkOrderPages, filters, page, workOrderStatus])

  const handleAction = useCallback((type, record) => {
    if (type === 'detail') {
      // history.push(location.pathname + `/detail/${record.id}/true`)
      navigate(
        `${location.pathname}/1?projectId=${record.projectId}&id=${record.id}&typeCode=GJGD000002`,
      )
      return
    }
    // if (type === 'handle') {
    //   history.push(`/operate/workPool/detail/${record.id}/false`)
    //   return
    // }
    // if (type === 'delete') {
    //   deleteWorkOrder({ id: record.id }, () => {
    //     onSearch()
    //   })
    //   return
    // }
  }, [navigate])

  const onStatusFilter = useCallback(
    (v: number) => {
      setWorkOrderStatus(v !== -1 ? v : undefined)
      updateFilters()
      setPage((p) => ({
        ...p,
        pageNum: 1,
      }))
    },
    [setPage, updateFilters],
  )

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'businessName',
        title: '状态',
        filters: workOrderStatusList,
        onFilter: onStatusFilter,
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumns,
    actions: ['detail'],
    fixed: 'right',
    onClick: handleAction,
    width: 110,
    disabled: (type, record: any) => {
      return type === 'handle' && record.workOrderStatus === 2
    },
  })

  return (
    <Main>
      <NewTitle>
        <FilterForm form={filterForm} onSearch={onSearch} projectOptions={projectOptions} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={workOrderPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </Main>
  )
}
export default WorkPool
