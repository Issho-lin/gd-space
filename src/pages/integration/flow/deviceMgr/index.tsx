/*
 * @Author: linqibin
 * @Date: 2023-09-15 17:04:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 10:08:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, NewTitle, Form, Table } from '@/components'
import { Input } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

const ParkDevice: React.FC = () => {
  const {
    Flow: { useDeviceApi },
  } = useApi('Integration')
  const { total, devicePages, getDevicePages, loading } = useDeviceApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getDevicePages({
      ...page,
      ...queryParams,
    })
  }, [getDevicePages, page, queryParams])

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  return (
    <Main>
      <NewTitle>
        <Form form={searchForm} layoutMode="inline">
          <Form.Item name="searchKey">
            <Input placeholder="输入设备名称/设备编码搜索" style={{ width: 220 }} />
          </Form.Item>
          <Button type="primary" icon="search" onClick={onSearch}>
            查询
          </Button>
        </Form>
      </NewTitle>
      <Table
        rowKey="id"
        columns={_columns}
        dataSource={devicePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
    </Main>
  )
}
export default ParkDevice
