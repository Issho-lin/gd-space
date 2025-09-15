/*
 * @Author: linqibin
 * @Date: 2023-07-27 16:19:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:51:48
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, FuncButton, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { STATUS_OPTIONS, _columns } from './const'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import AddForm from './add'
import Detail from './detail'
import dayjs from 'dayjs'

const Subscribe: React.FC = () => {
  const {
    StashSubscribe: { useStashSubscribeApi },
  } = useApi('Facility')
  const { getStashSubscribePages, loading, total, stashSubscribePages, postStashSubscribe } =
    useStashSubscribeApi()

  const [searchForm] = Form.useForm()

  const [status, setStatus] = useState<number>()

  //   查询参数
  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [startDate, endDate] = (params.time ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      startDate,
      endDate,
      time: undefined,
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const onReset = () => {
    searchForm.resetFields()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    setStatus(-1)
    getQueryParams()
  }

  const fetchList = useCallback(() => {
    getStashSubscribePages({ ...page, ...queryParams, status: status === -1 ? undefined : status })
  }, [getStashSubscribePages, page, queryParams, status])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [showAdd, setShowAdd] = useState(false)

  const [form] = Form.useForm()

  const onAdd = () => {
    setShowAdd(true)
  }

  const [editData, setEditData] = useState<any>({})

  const [detailVisible, setDetailVisible] = useState(false)

  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
    setEditData({})
  }, [])

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'statusName',
        title: '状态',
        filters: STATUS_OPTIONS,
        filterVal: status,
        onFilter: setStatus,
      },
    ],
  })

  const onAction = (type: string, record: typeof stashSubscribePages[0]) => {
    if (type === 'detail') {
      setDetailVisible(true)
      setEditData(record)
    }
  }

  const [columns] = useColumn({
    _columns: filterColumns,
    actions: ['detail'],
    fixed: 'right',
    width: 120,
    onClick: onAction,
  })

  const onFinish = (values: any) => {
    console.log(values)
    postStashSubscribe.run(values, () => {
      setShowAdd(false)
      fetchList()
    })
  }

  return (
    <>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={stashSubscribePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <AddForm
        visible={showAdd}
        onClose={() => setShowAdd(false)}
        form={form}
        onFinish={onFinish}
        confirmLoading={postStashSubscribe.loading}
      />
      <Detail
        visible={detailVisible}
        onClose={onDetailCancel}
        data={editData}
        fetchList={fetchList}
      />
    </>
  )
}
export default Subscribe
