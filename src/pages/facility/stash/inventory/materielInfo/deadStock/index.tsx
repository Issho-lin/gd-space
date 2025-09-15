/*
 * @Author: linqibin
 * @Date: 2023-07-28 10:51:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:54:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, NewTitle, Table } from '@/components'
import { Form } from 'antd'
import { useEffect, useMemo, useReducer, useState } from 'react'
import { _columns } from './const'
import SearchForm from './search'
import styles from './index.module.less'
import { useApi } from '@/hooks'
import dayjs from 'dayjs'

const DeadStock: React.FC = () => {
  const {
    StashDeadStock: { useDeadStockApi },
  } = useApi('Facility')
  const { getDeadStockList, deadStockList, exportDeadStockExcel, total, loading } =
    useDeadStockApi()

  const [searchForm] = Form.useForm()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [startTime, endTime] = (params.time ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      startTime,
      endTime,
      time: undefined,
    }
  }, {})

  useEffect(() => {
    getDeadStockList({
      ...queryParams,
      ...page,
    })
  }, [queryParams, getDeadStockList, page])

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  const onReset = () => {
    searchForm.resetFields()
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  const sum = useMemo(() => {
    return deadStockList.reduce((a, b) => a + Number(b.stockQty), 0)
  }, [deadStockList])

  const onExport = () => {
    exportDeadStockExcel.run({
      ...queryParams,
    })
  }

  return (
    <>
      <div className={styles.statis}>
        <span className={styles.count}>
          呆滞品总数：<i>{sum}</i>
        </span>
        {/* <span className={styles.price}>
          呆滞品总价：<i>10000</i>元
        </span> */}
      </div>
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
                  loading={exportDeadStockExcel.loading}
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
        dataSource={deadStockList}
        pageSize={page.pageSize}
        current={page.pageNum}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </>
  )
}
export default DeadStock
