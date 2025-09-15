/*
 * @Author: linqibin
 * @Date: 2023-07-28 10:51:48
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-14 11:01:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, Table } from '@/components'
import { Form } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import SearchForm from './search'
import Detail from './detail'
import { useApi, useColumn } from '@/hooks'

const Consuming: React.FC = () => {
  const {
    StashConsuming: { useStashConsumingApi },
  } = useApi('Facility')
  const { getEmpReqPages, empReqPages, total, loading } = useStashConsumingApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getEmpReqPages({
      ...queryParams,
      ...page,
    })
  }, [queryParams, page, getEmpReqPages])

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
    getQueryParams()
  }

  const [showDetail, setShowDetail] = useState(false)
  const [userId, setUserId] = useState<number>()

  const onActions = (type: string, record: typeof empReqPages[0]) => {
    if (type === 'detail') {
      setShowDetail(true)
      setUserId(record.userId)
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail'],
    fixed: 'right',
    width: 100,
    onClick: onActions,
  })
  return (
    <>
      <NewTitle>
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="userId"
        columns={columns}
        dataSource={empReqPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <Detail visible={showDetail} userId={userId} onClose={() => setShowDetail(false)} />
    </>
  )
}
export default Consuming
