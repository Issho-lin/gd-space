/*
 * @Author: linqibin
 * @Date: 2022-02-14 12:20:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 16:15:51
 * @Description: 财务管控
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useReducer, useState } from 'react'
import { Table, Form, Button, FuncButton, NewTitle, ValidStatusSpan, Select } from '@/components'
import { useColumn, useApi, useFilters } from '@/hooks'
import { _columns } from './const'
import { filtersOptions } from '../audit/const'
import Detail from './detail'
import ClearForm from './clear'
import ConfirmForm from './confirm'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
import type { FinanceListType } from '@/api/community/park/finance'
import Main from '@/layouts/main'

const ParkFinanceControl: React.FC = () => {
  const { useParkFinanceRecordApi } = useApi('ParkFinance')
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchFinanceList, financeList, total, dispatchReviewFinance, loading } =
    useParkFinanceRecordApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [showDetail, setShowDetail] = useState(false)
  const [showClear, setShowClear] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [recordProjectId, setRecordProjectId] = useState<number>()
  const [dayTime, setDayTime] = useState<string>()
  const [id, setId] = useState<number>()
  const [detailSource, setDetailSource] = useState<
    {
      key: number
      cardAmount: string
      temporaryAmount: string
      errorAmount: string
    }[]
  >([])
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [auditStatus, setAuditStatus] = useState<number>()

  const [detailForm] = Form.useForm()
  const [filterForm] = Form.useForm()
  const [clearForm] = Form.useForm()
  const [confirmForm] = Form.useForm()
  // 查询条件
  const [filters, updateFilters] = useReducer(() => {
    const values = filterForm.getFieldsValue()
    const [startTime, endTime] =
      values.dayTime?.map((item: any) => dayjs(item).format('YYYY-MM-DD HH:mm:ss')) || []
    return {
      ...values,
      startTime,
      endTime,
      dayTime: undefined,
    }
  }, {})
  // 获取列表
  const fetchList = useCallback(() => {
    fetchFinanceList({
      ...page,
      ...filters,
      auditStatus,
    })
  }, [fetchFinanceList, page, filters, auditStatus])
  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 详情
  const handleDetail = useCallback(
    (record: FinanceListType) => {
      setShowDetail(true)
      setRecordProjectId(record.projectId)
      setDayTime(record.dayTime)
      setDetailSource([
        {
          key: 1,
          cardAmount: `￥${record.cardAmount}`,
          temporaryAmount: `￥${record.temporaryAmount}`,
          errorAmount: `￥${record.errorAmount}`,
        },
      ])
      detailForm.setFieldsValue({
        ...record,
        auditStatusName: record.auditStatus === 1 ? '已稽核' : '未稽核',
      })
    },
    [detailForm],
  )
  // 复核
  const handleReview = useCallback(
    (record: FinanceListType) => {
      dispatchReviewFinance(
        {
          projectId: record.projectId,
          dayTime: record.dayTime,
          operatorId: record.operatorId,
        },
        updateFilters,
      )
    },
    [dispatchReviewFinance],
  )
  // 稽核
  const handleAudit = useCallback(
    (record: FinanceListType) => {
      confirmForm.setFieldsValue(record)
      setId(record.id)
      setShowConfirm(true)
    },
    [confirmForm],
  )
  // 列表操作
  const handleTableActions = useCallback(
    (type: string, record: FinanceListType) => {
      switch (type) {
        case 'detail':
          handleDetail(record)
          break
        case 'review':
          handleReview(record)
          break
        case 'audit':
          handleAudit(record)
          break
        default:
          break
      }
    },
    [handleAudit, handleDetail, handleReview],
  )

  // 配置表格过滤项
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'auditStatus',
        title: '稽核状态',
        ellipsis: true,
        // fixed: 'right',
        width: 130,
        filters: filtersOptions,
        onFilter: (v: number) => {
          setAuditStatus(v !== -1 ? v : undefined)
          updateFilters()
          setPage((p) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (text: number) => <ValidStatusSpan status={text} options={filtersOptions} />,
      },
    ],
  })
  // 配置列表操作项
  const [columns] = useColumn({
    _columns: filterColumn,
    width: 105,
    actions: ['audit', 'detail'],
    fixed: 'right',
    onClick: handleTableActions,
    disabled: (type, record: FinanceListType) => {
      return type === 'audit' && record.auditStatus === 1
    },
  })

  // 清分
  const handleClearing = useCallback(() => {
    console.log('---')
    setShowClear(true)
  }, [])
  // 清分成功回调
  const onClearSuccess = useCallback(() => {
    setPage((p) => ({ ...p, pageNum: 1 }))
    setShowClear(false)
  }, [])
  // 稽核成功回调
  const onConfirmSuccess = useCallback(() => {
    setPage((p) => ({ ...p, pageNum: 1 }))
    setShowConfirm(false)
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    if (!showDetail) {
      setRecordProjectId(undefined)
    }
  }, [showDetail])

  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['clearing']} onClick={handleClearing} />}>
        <Form form={filterForm} layoutMode="inline">
          <Form.Item name="projectId">
            <Select
              allowClear
              placeholder="选择项目"
              style={{ width: 220 }}
              options={projectOptions}
            />
          </Form.Item>
          <Form.Item name="dayTime">
            <DatePicker.RangePicker style={{ width: 330 }} showTime />
          </Form.Item>
        </Form>
        <Button type="primary" onClick={handleSearch} icon="search" style={{ marginRight: 0 }}>
          查询
        </Button>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={financeList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <Detail
        form={detailForm}
        projectId={recordProjectId}
        dayTime={dayTime}
        visible={showDetail}
        dataSource={detailSource}
        onClose={() => setShowDetail(false)}
      />
      <ClearForm
        form={clearForm}
        visible={showClear}
        onCancel={() => setShowClear(false)}
        projectOptions={projectOptions}
        onSuccess={onClearSuccess}
      />
      <ConfirmForm
        id={id}
        form={confirmForm}
        visible={showConfirm}
        onSuccess={onConfirmSuccess}
        onCancel={() => setShowConfirm(false)}
        layout={{
          labelCol: { span: 7 },
          wrapperCol: { span: 17 },
        }}
      />
    </Main>
  )
}
export default ParkFinanceControl
