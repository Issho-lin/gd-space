/*
 * @Author: linqibin
 * @Date: 2022-02-28 11:35:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 16:15:23
 * @Description: 财务管控-稽核
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import {
  Form,
  Query,
  Button,
  Table,
  ButtonSeries,
  NewTitle,
  ValidStatusSpan,
  Select,
} from '@/components'
import { _columns, filtersOptions } from './const'
import { useColumn, useFilters, useApi, useResize } from '@/hooks'
import Detail from './detail'
import { DatePicker } from 'antd'
import dayjs from 'dayjs'
// import AuditConfirm from './confirm'
import type { AuditListType } from '@/api/community/park/finance'
// import type { IRouteComponentProps } from 'umi'
import ConfirmForm from '../record/confirm'
import Main from '@/layouts/main'

const ParkFinanceAudit: React.FC<{ auditType: string }> = ({ auditType }) => {
  const { useParkCardAuditApi, useParkTempAuditApi } = useApi('ParkFinance')
  const {
    fetchCardAuditList,
    cardAuditList,
    cardAuditTotal,
    loading: cardLoading,
  } = useParkCardAuditApi()
  const {
    fetchTempAuditList,
    tempAuditList,
    tempAuditTotal,
    loading: tempLoading,
  } = useParkTempAuditApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [size] = useResize()

  const [showDetail, setShowDetail] = useState(false)
  const [dayTime, setDayTime] = useState<string>()
  const [operatorId, setOperatorId] = useState<number>()
  const [parkId, setParkId] = useState<number>()
  const [parkingLotId, setParkingLotId] = useState<string>()
  const [showConfirm, setShowConfirm] = useState(false)
  const [id, setId] = useState<number>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [auditStatus, setAuditStatus] = useState<number>()

  const [filterForm] = Form.useForm()
  const [form] = Form.useForm()
  const [auditForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    const values = filterForm.getFieldsValue()
    return {
      ...values,
      dayTime: values.dayTime ? dayjs(values.dayTime).format('YYYY/MM/DD') : undefined,
    }
  }, {})
  // 获取列表
  const fetchList = useCallback(() => {
    const params = {
      ...page,
      ...filters,
      auditStatus,
    }
    if (auditType === 'card') {
      fetchCardAuditList(params)
      return
    }
    fetchTempAuditList(params)
  }, [auditStatus, auditType, fetchCardAuditList, fetchTempAuditList, filters, page])
  // 表格数据
  const data = useMemo(() => {
    if (auditType === 'card') {
      return {
        dataSource: cardAuditList,
        total: cardAuditTotal,
      }
    }
    return {
      dataSource: tempAuditList,
      total: tempAuditTotal,
    }
  }, [auditType, cardAuditList, cardAuditTotal, tempAuditList, tempAuditTotal])
  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])
  // 稽核
  const handleAudit = useCallback(
    (record: AuditListType) => {
      setShowConfirm(true)
      setId(record.id)
      auditForm.setFieldsValue({
        ...record,
        dayTime: dayjs().format('YYYY/MM/DD'),
      })
    },
    [auditForm],
  )
  // 稽核成功回调
  const onConfirmSuccess = useCallback(() => {
    setPage((p) => ({ ...p, pageNum: 1 }))
    setShowConfirm(false)
  }, [])
  // 详情
  const handleDetail = useCallback(
    (record: AuditListType) => {
      setShowDetail(true)
      setParkId(record.parkId)
      setParkingLotId(record.parkingLotId)
      setDayTime(record.dayTime)
      setOperatorId(record.operatorId)
      form.setFieldsValue({
        ...record,
        auditStatusName: record.auditStatus === 1 ? '已稽核' : '未稽核',
      })
    },
    [form],
  )
  // 表格操作
  const handleTableActions = useCallback(
    (type: string, recrod: AuditListType) => {
      switch (type) {
        case 'detail':
          handleDetail(recrod)
          break
        case 'audit':
          handleAudit(recrod)
          break

        default:
          break
      }
    },
    [handleAudit, handleDetail],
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
        width: 100,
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
  // 配置表格操作项
  const [columns] = useColumn({
    _columns: filterColumn,
    width: size < 1750 ? 110 : 80,
    actions: ['detail', 'audit'],
    fixed: 'right',
    onClick: handleTableActions,
    disabled: (item, record) => {
      return record.auditStatus === 1 && item === 'audit'
    },
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  return (
    <Main>
      <NewTitle>
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="projectId">
            <Select
              options={projectOptions}
              style={{ width: 180 }}
              placeholder="选择项目"
              allowClear
            />
          </Form.Item>
          <Form.Item name="dayTime">
            <DatePicker style={{ width: 160 }} placeholder="选择统计时间" />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query width={203} placeholder="输入操作人" />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={handleSearch} icon="search" style={{ marginRight: 0 }}>
            查询
          </Button>
        </ButtonSeries>
      </NewTitle>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={data.dataSource}
        total={data.total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={auditType === 'card' ? cardLoading : tempLoading}
      />
      <Detail
        visible={showDetail}
        parkId={parkId}
        parkingLotId={parkingLotId}
        dayTime={dayTime}
        operatorId={operatorId}
        onClose={() => setShowDetail(false)}
        form={form}
        auditType={auditType}
      />
      {/* <AuditConfirm
        form={auditForm}
        visible={showConfirm}
        onFinish={handleAuditConfirm}
        onCancel={() => setShowConfirm(false)}
      /> */}
      <ConfirmForm
        id={id}
        form={auditForm}
        visible={showConfirm}
        onSuccess={onConfirmSuccess}
        onCancel={() => setShowConfirm(false)}
        type={auditType === 'card' ? 'card' : 'temp'}
        layout={{
          labelCol: { span: 9 },
          wrapperCol: { span: 15 },
        }}
      />
    </Main>
  )
}
export default ParkFinanceAudit
