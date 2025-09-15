/*
 * @Author: linqibin
 * @Date: 2023-06-27 17:08:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-12 11:41:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { _columns } from './const'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
// import { history } from 'umi'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
import { WORK_ORDER_TYPE } from '@/pages/facility/workOrder/common/const'

const WorkOrderPool: React.FC = () => {
  const {
    WorkOrderPool: { useWorkOrderPoolApi, useWorkOrderStatusList },
  } = useApi('Facility')
  const { getWorkOrderPoolPages, total, workOrderPool, loading } = useWorkOrderPoolApi()
  const { workOrderStatusList } = useWorkOrderStatusList()

  const navigate = useNavigate()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [status, setStatus] = useState(-1)

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer<any>(() => {
    const params = searchForm.getFieldsValue()
    const [startTime, endTime] = (params.time || []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD HH:mm:ss'),
    )
    return {
      startTime,
      endTime,
      projectId: params.projectId,
      searchKey: params.searchKey,
    }
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    searchForm.resetFields()
    getQueryParams()
    setStatus(-1)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    getWorkOrderPoolPages({
      ...page,
      ...(queryParams as any),
      businessCode: status === -1 ? undefined : status,
      typeCode: WORK_ORDER_TYPE.ENERGY_ORDER,
    })
  }, [getWorkOrderPoolPages, page, queryParams, status])

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'businessName',
        title: '状态',
        filters: workOrderStatusList,
        filterVal: status,
        onFilter: setStatus,
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumns,
    actions: ['detail'],
    fixed: 'right',
    width: 120,
    onClick: (_type: string, record: (typeof workOrderPool)[0]) => {
      navigate(
        `${location.pathname}/${record.id}?projectId=${record.projectId}&id=${record.id}&typeCode=${record.typeCode}&workCode=${record.workCode}`,
      )
    },
  })

  return (
    <Main>
      <NewTitle>
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={workOrderPool}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
    </Main>
  )
}
export default WorkOrderPool
