/*
 * @Author: pengli
 * @Date: 2023-07-20 10:06:47
 * @LastEditors: pengli
 * @LastEditTime: 2023-07-20 10:06:47
 * @Description: 保养-执行监控
 *
 * Copyright (c) 2023 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { StatisCard, Form, Table, NewTitle } from '@/components'
import Main from '@/layouts/withCard'
import { useColumns } from './const'
import { useApi, useColumn, useResize } from '@/hooks'
import FilterForm from './filter'
import Close from './close'
import Report from './report'
import styles from './index.module.less'
const Monitor: React.FC = () => {
  const [size] = useResize()
  const [showClose, setShowClose] = useState(false)
  const [isShow, setIsShow] = useState<boolean>(false)
  const {
    MaintenanceMonitor: { useMaintenceRecordApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    monitorPage,
    recordStatistics,
    queryMaintenanceMonitorStatistics,
    fetchMaintenanceMonitorPages,
    closeMaintenanceMonitorTask,
  } = useMaintenceRecordApi()
  const [filterForm] = Form.useForm()
  const [deleteForm] = Form.useForm()

  const [id, setId] = useState<number>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})

  // 获取列表
  const fetchList = useCallback(async () => {
    return await fetchMaintenanceMonitorPages({
      ...page,
      ...filters,
      bussType: 2,
    })
  }, [fetchMaintenanceMonitorPages, filters, page])

  // 统计数据
  const statisData = useMemo(() => {
    return [
      {
        key: 1,
        label: '全部',
        value: recordStatistics?.allNum ?? 0,
      },
      {
        key: 2,
        label: '进行中',
        value: recordStatistics?.progressNum ?? 0,
      },
      {
        key: 3,
        label: '已完成',
        value: recordStatistics?.finishedNum ?? 0,
      },
      {
        key: 4,
        label: '过期未完成',
        value: recordStatistics?.expirationNum ?? 0,
      },
      {
        key: 5,
        label: '已关闭',
        value: recordStatistics?.closedNum ?? 0,
      },
    ]
  }, [recordStatistics])

  // 查看任务
  const handleCheck = useCallback((record) => {
    // TODO
    setIsShow(true)
    setId(record.id)
  }, [])

  // 关闭任务
  const handleClose = useCallback((record) => {
    setShowClose(true)
    setId(record.id)
  }, [])

  // 表格操作
  const handleTableAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'overview':
          handleCheck(record)
          break
        case 'control':
          if (record.taskStatus === 0 || record.taskStatus === 1) {
            handleClose(record)
          }
          break
        default:
          break
      }
    },
    [handleCheck, handleClose],
  )

  // 配置表格操作项
  const [columns] = useColumn({
    _columns: useColumns(),
    width: size < 1800 ? 110 : 85,
    actions: ['control', 'overview'],
    onClick: handleTableAction,
    fixed: 'right',
    renderCustom: {
      control: (record: any) =>
        record.taskStatus === 0 || record.taskStatus === 1 ? (
          <a>关闭</a>
        ) : (
          <p className={styles.notclose}>关闭</p>
        ),
      overview: () => <a>查看任务</a>,
    },
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    queryMaintenanceMonitorStatistics({ bussType: 2 })
  }, [queryMaintenanceMonitorStatistics])
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ ...page, pageNum: 1 })
  }, [setPage, updateFilters, page])
  const onFinish = (values: any) => {
    if (!id) return
    closeMaintenanceMonitorTask.run({ ...values, taskId: id }, () => {
      deleteForm.resetFields()
      updateFilters()
      setShowClose(false)
      setId(undefined)
    })
  }
  return (
    <Main card={<StatisCard data={statisData} />}>
      <>
        <NewTitle>
          <FilterForm form={filterForm} onSearch={onSearch} />
        </NewTitle>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={monitorPage}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          scrollX={1300}
          loading={loading}
        />
        <Close
          form={deleteForm}
          onFinish={onFinish}
          visible={showClose}
          onClose={() => setShowClose(false)}
          confirmLoading={closeMaintenanceMonitorTask.loading}
        />
        <Report visible={isShow} onClose={() => setIsShow(false)} id={id} />
      </>
    </Main>
  )
}
export default Monitor
