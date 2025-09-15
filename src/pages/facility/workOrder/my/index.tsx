/*
 * @Author: linqibin
 * @Date: 2023-06-27 18:28:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-19 14:35:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Tabs } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useReducer, useState } from 'react'
// import { history } from 'umi'
import { WORK_ORDER_TYPE } from '../common/const'
import { _columns } from './const'
import SearchForm from './search'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const MyWorkOrder: React.FC = () => {
  const {
    WorkOrderMy: { useMyOrderApi, useWorkOrderPages },
  } = useApi('Facility')
  const { getMyOrderCount, myOrderCount, exportMyOrder } = useMyOrderApi()
  const { total, workOrderPages, getWorkOrderPages, loading } = useWorkOrderPages()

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

  useEffect(() => {
    getMyOrderCount(queryParams as any)
  }, [getMyOrderCount, queryParams])

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [active, setActive] = useState('0')

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    searchForm.resetFields()
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    getWorkOrderPages({
      ...page,
      ...(queryParams as any),
      myWorkOrderType: active,
    })
  }, [active, getWorkOrderPages, page, queryParams])

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    fixed: 'right',
    width: 120,
    onClick: (_type: string, record: (typeof workOrderPages)[0]) => {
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
    exportMyOrder.run({
      ...(queryParams as any),
      myWorkOrderType: active,
    })
  }

  return (
    <Main>
      <NewTitle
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
                  新增工单
                </Button>
              ),
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportMyOrder.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Tabs activeKey={active} onChange={setActive}>
        <Tabs.TabPane tab={`全部（${myOrderCount.totalNum}）`} key="0" />
        <Tabs.TabPane tab={`我受理的（${myOrderCount.handledNum}）`} key="1" />
        <Tabs.TabPane tab={`我提交的（${myOrderCount.submitNum}）`} key="2" />
      </Tabs>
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
export default MyWorkOrder
