import { Form, Button, ButtonSeries, Table } from '@/components'
import { Select, Input, DatePicker } from 'antd'
import styles from './index.module.less'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { useApi, useColumn } from '@/hooks'
import { _columns, OPERTAION_OPTIONS } from './const'
import dayjs from 'dayjs'
import type { MaintenanceStandard } from '@/api/facility'
import Detail from './detail'
const { RangePicker } = DatePicker
const InspectionLog: React.FC = () => {
  const [detailVisible, setDetailVisible] = useState<boolean>(false)
  const [detailData, setDetailData] = useState<MaintenanceStandard.ResMaintenanceRecordList>()
  const [filterForm] = Form.useForm()
  const {
    MaintenanceStandard: { useMaintenanceRecordApi },
  } = useApi('Facility')
  const { fetchMaintenanceRecordPages, maintenanceRecordPages, total, loading } = useMaintenanceRecordApi()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(
    () => {
      return filterForm.getFieldsValue()
    },
    { timeRange: [dayjs(), dayjs().add(7, 'day')] },
  )
  // time 时间转换
  const filtersParams = useMemo(() => {
    return {
      ...filters,
      timeRange: undefined,
      startDate: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD')
        : undefined,
      endDate: filters.timeRange ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') : undefined,
    }
  }, [filters])
  // 获取列表
  const fetchList = useCallback(() => {
    fetchMaintenanceRecordPages({ ...filtersParams, ...page })
  }, [fetchMaintenanceRecordPages, filtersParams, page])
  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])
  // 重置查询
  const handleReset = () => {
    filterForm.resetFields()
    updateFilters()
  }
  useEffect(() => {
    fetchList()
  }, [fetchList])
  const [columns] = useColumn({
    _columns: _columns,
    actions: ['overview'],
    width: 100,
    onClick: (_action: string, record: MaintenanceStandard.ResMaintenanceRecordList) => {
      setDetailVisible(true)
      setDetailData(record)
    },
    fixed: 'right',
  })
  return (
    <>
      <div className={styles.form}>
        <Form
          form={filterForm}
          layoutMode="inline"
          width="unset"
          initialValues={{ timeRange: [dayjs(), dayjs().add(6, 'day')] }}
        >
          <Form.Item name="creatorName">
            <Input autoComplete="off" placeholder="请输入操作人" style={{ width: 160 }} />
          </Form.Item>
          <Form.Item name="operationType">
            <Select
              style={{ width: 160 }}
              placeholder="请选择操作类型"
              allowClear
              options={OPERTAION_OPTIONS}
            />
          </Form.Item>
          <Form.Item name="timeRange">
            <RangePicker style={{ width: 250 }} placeholder={['开始日期', '结束日期']} />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={handleSearch} icon="search">
            查询
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </ButtonSeries>
      </div>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={maintenanceRecordPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        scrollY="calc(100vh - 346px)"
        onPageChange={setPage}
        loading={loading}
      />
      <Detail
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false)
          setDetailData(undefined)
        }}
        detailData={detailData}
      />
    </>
  )
}
export default InspectionLog
