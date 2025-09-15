/*
 * @Author: linqibin
 * @Date: 2023-03-20 11:29:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-23 17:31:56
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, NewTitle, Table } from '@/components'
import { Input } from 'antd'
import { columns } from './const'
import { useApi } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import Main from '@/layouts/main'

const ProductManage: React.FC = () => {
  const {
    Product: { useProductMngApi },
  } = useApi('GdCenter')
  const { total, productList, fetchProductList } = useProductMngApi()

  const [form] = Form.useForm()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(() => {
    return form.getFieldsValue()
  }, {})

  useEffect(() => {
    fetchProductList({
      ...page,
      ...filters,
    })
  }, [fetchProductList, filters, page])

  const onSearch = () => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }
  return (
    <Main>
      <NewTitle>
        <Form form={form} layoutMode="inline">
          <Form.Item name="searchKey">
            <Input style={{ width: 240 }} placeholder="请输入产品名称/编码" />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
      </NewTitle>
      <Table
        rowKey="productId"
        columns={columns}
        dataSource={productList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
    </Main>
  )
}
export default ProductManage
