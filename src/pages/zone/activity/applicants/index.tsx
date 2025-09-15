/*
 * @Author: liuyue
 * @Date: 2024-10-10 16:18:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 18:38:22
 * @Description: 报名人数
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form, DataPanel } from '@/components'
import { useApi, useColumn, useLocation } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { _columns, APPROVE_STATUS } from './const'
import FilterForm from './filter'
import DetailLayout from '@/layouts/detail'
import ExamineModel from './examine'
import dayjs from 'dayjs'

const Applicants: React.FC = () => {
  const {
    ZoneActivity: { useEnrollApi },
  } = useApi('Zone')
  const {
    getActivityEnrollPage,
    records,
    total,
    loading,
    getActivityEnrollCount,
    statistics,
    exportActivityEnroll,
    exportLoading,
    approveActivity,
    approveLoading,
  } = useEnrollApi()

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
    getActivityEnrollCount({ activityId: +query.activityId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.activityId])

  useEffect(() => {
    if (!query.activityId) {
      return
    }
    getActivityEnrollPage({
      ...queryParams,
      ...page,
      activityId: +query.activityId,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, query.activityId, queryParams])

  const [addForm] = Form.useForm()
  const [showModal, setShowModal] = useState(false)
  const [id, setId] = useState<number>()

  const onFinish = (values) => {
    console.log(values, 'onFinish')
    if (!id) {
      return
    }
    approveActivity(
      {
        enrollId: id,
        ...values,
      },
      () => {
        setShowModal(false)
        setPage((p) => ({ ...p, pageNum: 1 }))
      },
    )
  }
  const [isApprove, setIsApprove] = useState('N')

  const handleAction = useCallback((_type: string, record: (typeof records)[0]) => {
    setShowModal(true)
    setId(record.enrollId)
    setIsApprove(record.isApprove)
  }, [])

  const [columns] = useColumn({
    _columns,
    actions: ['approve', 'detail'],
    fixed: 'right',
    onClick: handleAction,
    width: 100,
    renderCustom: {
      approve: (record: (typeof records)[0]) => {
        if (record.approveStatus === APPROVE_STATUS.pending && record.isApprove === 'Y') {
          return <a>审批</a>
        }
        return null
      },
      detail: (record: (typeof records)[0], data: string[]) => {
        // 不是待审核状态，或没有审核权限
        if (
          record.approveStatus !== APPROVE_STATUS.pending ||
          !data.includes('approve') ||
          record.isApprove === 'N'
        ) {
          return <a>详情</a>
        }
        return null
      },
    },
  })

  const onExport = () => {
    if (!query.activityId) {
      return
    }
    exportActivityEnroll({ ...queryParams, activityId: +query.activityId })
  }

  return (
    <DetailLayout title={'报名人数'}>
      <DataPanel data={statistics} showSelect={false} />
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
        rowKey="enrollId"
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />

      <ExamineModel
        onFinish={onFinish}
        form={addForm}
        onCancel={() => setShowModal(false)}
        visible={showModal}
        id={id}
        isApprove={isApprove}
        confirmLoading={approveLoading}
      />
    </DetailLayout>
  )
}
export default Applicants
