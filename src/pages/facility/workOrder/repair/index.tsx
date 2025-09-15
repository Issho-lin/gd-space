/*
 * @Author: linqibin
 * @Date: 2023-06-27 17:09:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:38:15
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Select, Table } from '@/components'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import StatisCard from '../common/statistics'
import { _columns } from './const'
import SearchForm from './search'
// import { history } from 'umi'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const RepairWorkOrder = () => {
  // 项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    WorkOrderRepair: { useRepairOrderApi },
    WorkOrderMy: { useWorkOrderPages },
    WorkOrderPool: { useWorkOrderStatusList },
  } = useApi('Facility')

  const { workOrderStatusList } = useWorkOrderStatusList()
  const { getRepairOrderStatis, statisticsData, statLoading } = useRepairOrderApi()

  const [projectId, setProjectId] = useState()

  useEffect(() => {
    getRepairOrderStatis({ projectId })
  }, [getRepairOrderStatis, projectId])

  const navigate = useNavigate()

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

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const { getWorkOrderPages, total, workOrderPages, loading } = useWorkOrderPages()

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    searchForm.resetFields()
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const [status, setStatus] = useState(-1)

  useEffect(() => {
    getWorkOrderPages({
      ...page,
      ...(queryParams as any),
      businessCode: status === -1 ? undefined : status,
      repairOrderFlag: 1,
      projectId
    })
  }, [getWorkOrderPages, page, projectId, queryParams, status])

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
    onClick: (_type: string, record: typeof workOrderPages[0]) => {
      navigate(
        `${location.pathname}/3?projectId=${record.projectId}&id=${record.id}&typeCode=${record.typeCode}&workCode=${record.workCode}`,
      )
    },
  })

  return (
    <Main>
      <NewTitle
        renderOperate={
          <Select
            style={{ width: 200 }}
            options={projectOptions}
            value={projectId}
            onChange={setProjectId}
            allowClear
            showSearch
            optionFilterProp="label"
            placeholder="请选择项目"
          />
        }
      />
      <StatisCard data={statisticsData} loading={statLoading}/>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button
                  icon="add"
                  type="primary"
                  onClick={() => navigate(`${location.pathname}/1`)}
                >
                  新增工单
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={workOrderPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
    </Main>
  )
}
export default RepairWorkOrder
