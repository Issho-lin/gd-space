/*
 * @Author: linqibin
 * @Date: 2022-08-05 08:45:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 15:42:26
 * @Description: 住户审核
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, ButtonSeries, Table, Form, NewTitle } from '@/components'
import { useApi, useColumn, useFilters } from '@/hooks'
import FilterForm from './filter'
import { AuditStatus, _columns } from './const'
import { useCallback, useEffect, useReducer, useState } from 'react'
import dayjs from 'dayjs'
import ApproveForm from './approve'
import AuditStatusSpan from './status'
import Detail from './detail'
import type { ClientApproveType } from '@/api/operate/clientAudit'
import Main from '@/layouts/main'

const ClientAudit: React.FC = () => {
  const { useClientAuditApi } = useApi('ClientAudit')
  const {
    fetchClientApprove,
    clientApprove,
    total,
    dispatchApproveClient,
    fetchApproveLog,
    approveLog,
    loading,
    confirmLoading,
    logLoading,
  } = useClientAuditApi()

  const [filterForm] = Form.useForm()
  const [approveForm] = Form.useForm()
  const [detailForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    const values = filterForm.getFieldsValue()
    const [startTime, endTime] =
      values.time?.map((item: any) => dayjs(item).format('YYYY-MM-DD')) || []
    return {
      ...values,
      time: undefined,
      startTime,
      endTime,
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [showApprove, setShowApprove] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const [approveId, setApproveId] = useState(-1)
  const [approveStatus, setApproveStatus] = useState<number>()
  const [userPhoto, setUserPhoto] = useState('')

  const fetchList = useCallback(() => {
    fetchClientApprove({
      approveStatus,
      ...filters,
      ...page,
    })
  }, [approveStatus, fetchClientApprove, filters, page])

  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  const handleApprove = useCallback((record: ClientApproveType) => {
    if (record.approveStatus === 1) {
      return
    }
    setShowApprove(true)
    setApproveId(record.id)
    console.log(record)
  }, [])

  const handleDetail = useCallback(
    (record: ClientApproveType) => {
      setShowDetail(true)
      setUserPhoto(record.showUserPhoto)
      detailForm.setFieldsValue(record)
      fetchApproveLog({
        approveId: record.id,
      })
    },
    [detailForm, fetchApproveLog],
  )

  const handleAction = useCallback(
    (type: string, record: ClientApproveType) => {
      console.log(type, record)
      switch (type) {
        case 'approve':
          handleApprove(record)
          break
        case 'detail':
          handleDetail(record)
          break

        default:
          break
      }
    },
    [handleDetail, handleApprove],
  )

  const onStatusFilter = useCallback((v: number) => {
    setApproveStatus(v !== -1 ? v : undefined)
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'approveStatusName',
        title: '审核状态',
        width: 120,
        filters: AuditStatus,
        onFilter: onStatusFilter,
        render: (text: string, record: ClientApproveType) => {
          return <AuditStatusSpan status={record.approveStatus} label={text} />
        },
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumns,
    width: 120,
    actions: ['approve', 'detail'],
    onClick: handleAction,
    fixed: 'right',
    disabled: (action, record: ClientApproveType) => {
      return action === 'approve' && record.approveStatus !== 0
    },
    // renderCustom: {
    //   approve: (record: ClientApproveType) => (record.approveStatus === 0 ? <a>审核</a> : null),
    //   detail: (record: ClientApproveType) => (record.approveStatus !== 0 ? <a>详情</a> : null),
    // },
  })

  const onSubmitApprove = useCallback(
    (values) => {
      dispatchApproveClient(
        {
          ...values,
          approveId,
        },
        () => {
          updateFilters()
          setShowApprove(false)
        },
      )
    },
    [approveId, dispatchApproveClient],
  )

  return (
    <Main>
      <NewTitle>
        <FilterForm form={filterForm} />
        <ButtonSeries>
          <Button onClick={handleSearch} type="primary">
            查询
          </Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={clientApprove}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX="max-content"
        loading={loading}
      />
      <ApproveForm
        form={approveForm}
        visible={showApprove}
        onCancel={() => setShowApprove(false)}
        onFinish={onSubmitApprove}
        confirmLoading={confirmLoading}
      />
      <Detail
        visible={showDetail}
        form={detailForm}
        logList={approveLog}
        userPhoto={userPhoto}
        onClose={() => {
          setShowDetail(false)
        }}
        loading={logLoading}
      />
    </Main>
  )
}
export default ClientAudit
