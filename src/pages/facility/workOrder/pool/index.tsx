/*
 * @Author: linqibin
 * @Date: 2023-06-27 17:08:16
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-23 15:00:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { _columns } from './const'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
// import { history } from 'umi'
import dayjs from 'dayjs'
import { WORK_ORDER_TYPE } from '../common/const'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const WorkOrderPool: React.FC = () => {
  const {
    WorkOrderPool: { useWorkOrderPoolApi, useWorkOrderStatusList },
  } = useApi('Facility')
  const { getWorkOrderPoolPages, total, workOrderPool, loading, exportExcel, exportLoading } =
    useWorkOrderPoolApi()
  const { workOrderStatusList } = useWorkOrderStatusList()

  const navigate = useNavigate()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [status, setStatus] = useState(-1)

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer<any>(() => {
    const { time, ...rst } = searchForm.getFieldsValue()
    const [startTime, endTime] = (time || []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD HH:mm:ss'),
    )
    return {
      startTime,
      endTime,
      ...rst,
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
      if (record.typeCode === WORK_ORDER_TYPE.REPAIR_ORDER) {
        navigate(
          `${location.pathname}/2?projectId=${record.projectId}&id=${record.id}&typeCode=${record.typeCode}&workCode=${record.workCode}`,
        )
      } else if (record.typeCode === WORK_ORDER_TYPE.ALARM_ORDER) {
        navigate(
          `${location.pathname}/3?projectId=${record.projectId}&id=${record.id}&typeCode=${record.typeCode}&workCode=${record.workCode}`,
        )
      } else if (record.typeCode === WORK_ORDER_TYPE.ENERGY_ORDER) {
        navigate(
          `${location.pathname}/4?projectId=${record.projectId}&id=${record.id}&typeCode=${record.typeCode}&workCode=${record.workCode}`,
        )
      }
    },
  })

  const onExport = () => {
    exportExcel({
      ...(queryParams as any),
      businessCode: status === -1 ? undefined : status,
    })
  }

  return (
    <Main>
      <NewTitle
        screenAdaptation
        screenAdaptationSize={1600}
        renderOperate={
          <FuncButton
            code={['add', 'export']}
            render={{
              add: (
                <Button
                  type="primary"
                  icon="add"
                  onClick={() => {
                    navigate(`${location.pathname}/1`)
                  }}
                >
                  新增
                </Button>
              ),
              export: (
                <Button type="primary" icon="export" onClick={onExport} loading={exportLoading}>
                  导出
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
