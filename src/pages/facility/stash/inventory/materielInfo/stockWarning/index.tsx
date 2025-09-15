/*
 * @Author: linqibin
 * @Date: 2023-07-28 10:51:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:24:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, NewTitle, Table } from '@/components'
import { useApi } from '@/hooks'
import { Form } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import SearchForm from './search'

const StockWarning: React.FC = () => {
  const {
    StashStockWarning: { useStashStockWarningApi },
  } = useApi('Facility')
  const { getStockWarningPages, stockWarningPages, total, loading, exportStockWarning } =
    useStashStockWarningApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getStockWarningPages({
      ...queryParams,
      ...page,
    })
  }, [queryParams, page, getStockWarningPages])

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

  const onExport = () => {
    exportStockWarning.run({
      ...queryParams,
      ...page,
    })
  }
  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  onClick={onExport}
                  loading={exportStockWarning.loading}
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
      <Table
        rowKey="id"
        columns={_columns}
        dataSource={stockWarningPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
    </>
  )
}
export default StockWarning
