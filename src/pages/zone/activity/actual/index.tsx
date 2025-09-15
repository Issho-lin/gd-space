/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 17:39:23
 * @Description: 报名人数
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form } from '@/components'
import { useApi, useColumn, useLocation } from '@/hooks'
import { useEffect, useReducer, useState } from 'react'
import FilterForm from './filter'
import DetailLayout from '@/layouts/detail'
import { _columns } from './const'
import dayjs from 'dayjs'

const Actual: React.FC = () => {
  const {
    ZoneActivity: { useActualApi },
  } = useApi('Zone')
  const { getActivityActualPage, records, total, loading, exportActivityActual, exportLoading } =
    useActualApi()

  const { query } = useLocation<{ activityId: string }>()

  const [filterForm] = Form.useForm()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [queryParams, getQueryParams] = useReducer(() => {
    const { time, ...rest } = filterForm.getFieldsValue()
    const [startTime, endTime] = time?.map((item) => dayjs(item).format('YYYY-MM-DD')) ?? []
    return {
      ...rest,
      startTime,
      endTime,
    }
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  useEffect(() => {
    if (!query.activityId) {
      return
    }
    getActivityActualPage({ ...queryParams, ...page, activityId: +query.activityId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.activityId, page, queryParams])

  const [columns] = useColumn({
    _columns,
    actions: [],
    fixed: 'right',
    width: 100,
  })

  const onExport = () => {
    if (!query.activityId) {
      return
    }
    exportActivityActual({ activityId: +query.activityId, ...queryParams })
  }

  return (
    <DetailLayout title={'实际参与人数'}>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={onExport} loading={exportLoading}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={records}
        rowKey="personId"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />
    </DetailLayout>
  )
}
export default Actual
