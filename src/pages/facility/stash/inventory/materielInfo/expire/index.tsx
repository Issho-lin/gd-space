/*
 * @Author: linqibin
 * @Date: 2023-07-28 10:51:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:51:49
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, NewTitle, Table } from '@/components'
import { useApi } from '@/hooks'
import { Form } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import SearchForm from './search'

const Expire: React.FC = () => {
  const {
    StashExpire: { useExpireMaterialApi },
  } = useApi('Facility')
  const { getExpireMaterialPages, total, loading, expireMaterialPages, exportExpireMaterialList } =
    useExpireMaterialApi()

  const [searchForm] = Form.useForm()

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

  useEffect(() => {
    getExpireMaterialPages({
      ...queryParams,
      ...page,
    })
  }, [queryParams, page, getExpireMaterialPages])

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
    exportExpireMaterialList.run(queryParams)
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
                  loading={exportExpireMaterialList.loading}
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
        dataSource={expireMaterialPages}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </>
  )
}
export default Expire
