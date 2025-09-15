import { Tabs } from 'antd'
import React, { useState, useCallback, useMemo, useEffect } from 'react'
import { tableColumns, taskStatusOptions, tabs } from './const'
import { NewTitle, FuncButton, Form, Table, Button, Message } from '@/components'
import SearchForm from './search'
import { useApi, useColumn, useFilters, useTable, useLocation } from '@/hooks'
import DealTask from './deal'
import { useNavigate } from 'react-router-dom'
import dayjs from 'dayjs'
import Main from '@/layouts/main'
const QualityCheck: React.FC = () => {
  const navigate = useNavigate()
  const {
    query: { active },
  } = useLocation<{ active: string }>()
  const {
    QualityCheck: { useQualityCheckApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    qualityCheckPages,
    fetchQualityCheckPages,
    fetchHandleQualityCheck,
    fetchExportQualityCheck,
    fetchBatchQualityCheck,
  } = useQualityCheckApi()
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [approveId, setApproveId] = useState<number>(0)
  const [checkRange, setCheckRange] = useState<string>('2')
  useEffect(() => {
    if (active) setCheckRange(active)
  }, [active])
  const [status, setStatus] = useState<number>(-1)
  const [visible, setVisible] = useState<boolean>(false)
  const [approveForm] = Form.useForm()
  const [filterForm] = Form.useForm()
  const { page, updateFilters, setPage, filters, pageNum, pageSize } = useTable(filterForm)
  const filtersParams = useMemo(() => {
    return {
      ...filters,
      checkRange: +checkRange,
      taskStatus: status < 0 ? undefined : status,
      timeRange: undefined,
      startTime: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD')
        : undefined,
      endTime: filters.timeRange ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') : undefined,
    }
  }, [filters, checkRange, status])
  const fetchList = useCallback(() => {
    fetchQualityCheckPages({
      ...page,
      ...filtersParams,
    })
  }, [fetchQualityCheckPages, filtersParams, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])
  // 导出
  const exportFunc = useCallback(() => {
    const params = { ...filtersParams }
    fetchExportQualityCheck.run(params)
  }, [filtersParams, fetchExportQualityCheck])
  // FunctionButton 合集
  const handleFuncButton = useCallback(
    (action: string) => {
      switch (action) {
        case 'export':
          exportFunc()
          break
        case 'batchApprove':
          if (!selectedRowKeys.length) {
            Message.warning('请选取核查任务', 3)
          } else {
            setVisible(true)
          }
          break
        default:
          break
      }
    },
    [exportFunc, selectedRowKeys],
  )
  const [filterColumn] = useFilters({
    _columns: [
      ...tableColumns,
      {
        key: 'taskStatus',
        title: '任务状态',
        ellipsis: true,
        filters: taskStatusOptions,
        onFilter: (n: number) => {
          setStatus(n)
        },
        render: (text: number) => {
          return taskStatusOptions.find((item) => item.value === text)?.label
        },
      },
    ],
  })
  const onAction = (action: string, record: (typeof qualityCheckPages)[0]) => {
    switch (action) {
      case 'handle': // 处理
        navigate(location.pathname + '/2?id=' + record.id)
        break
      case 'detail': // 详情
        navigate(location.pathname + '/1?id=' + record.id)
        break
      case 'approve': // 审核
        setVisible(true)
        setApproveId(record.id)
        break
      default:
        break
    }
  }
  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['handle', 'detail', 'approve'],
    fixed: 'right',
    width: 160,
    onClick: onAction,
    renderCustom: {
      approve: (record) =>
        record?.auditPermission || record?.delayPermission || record?.closedPermission ? (
          <a>审核</a>
        ) : null,
      handle: (record) => (record?.handlePermission ? <a>处理</a> : null),
    },
  })
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const approveCancel = () => {
    setVisible(false)
    setSelectedRowKeys([])
    approveForm.resetFields()
  }
  const approveFinish = useCallback(
    (values: any) => {
      const handleParams: (arr: React.Key[]) => any[] = (arrId?: React.Key[]) => {
        if (!arrId?.length) return []
        return arrId?.map((taskId) => {
          const result = { ...values, checkTaskId: taskId }
          const originTask = qualityCheckPages.find((item) => item.id === taskId)
          if (!originTask) return
          // 完成待审核
          if (originTask.taskStatus === 3) {
            if (originTask.rectificationFollowUp) {
              result.checkTaskStatus = values.isQualified ? 7 : 2
            } else {
              result.checkTaskStatus = values.isQualified ? 7 : 1
            }
            result.taskTrajectoryName = values.isQualified ? '任务完成' : '审核完成不通过'
            result.operatorRecord = values.isQualified ? '通过' : '不通过'
          }
          // 关闭待审核
          if (originTask.taskStatus === 5) {
            result.checkTaskStatus = values.isQualified ? 6 : 1
            result.taskTrajectoryName = values.isQualified ? '任务关闭' : '审核关闭不通过'
            result.operatorRecord = values.isQualified ? '通过' : '不通过'
          }
          // 延期待审核
          if (originTask.taskStatus === 4) {
            result.checkTaskStatus = 2
            result.taskTrajectoryName = values.isQualified ? '审核延期通过' : '审核延期不通过'
            result.operatorRecord = values.isQualified ? '审核延期通过' : '审核延期不通过'
          }
          return result
        })
      }
      if (selectedRowKeys.length) {
        const params = handleParams(selectedRowKeys)
        console.log('批审核', params)
        fetchBatchQualityCheck.run(params, () => {
          setVisible(false)
          setSelectedRowKeys([])
          setApproveId(0)
          approveForm.resetFields()
          updateFilters()
        })
      } else {
        const params = handleParams([approveId])
        console.log('单审核', params)
        fetchHandleQualityCheck.run(params[0], () => {
          setVisible(false)
          setApproveId(0)
          setSelectedRowKeys([])
          approveForm.resetFields()
          updateFilters()
        })
      }
    },
    [
      approveForm,
      approveId,
      fetchBatchQualityCheck,
      fetchHandleQualityCheck,
      qualityCheckPages,
      selectedRowKeys,
      updateFilters,
    ],
  )
  return (
    <Main>
      <Tabs activeKey={checkRange} onChange={setCheckRange}>
        {tabs.map((item) => (
          <Tabs.TabPane key={item.key} tab={item.label} />
        ))}
      </Tabs>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['batchApprove', 'export']}
            onClick={handleFuncButton}
            render={{
              batchHandle: (
                <Button disabled={!qualityCheckPages.length} type="primary">
                  批量审批
                </Button>
              ),
              export: (
                <Button
                  type="primary"
                  onClick={exportFunc}
                  icon="export"
                  loading={fetchExportQualityCheck.loading}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={qualityCheckPages}
        loading={loading}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        rowSelection={{
          onChange: onSelectChange,
          selectedRowKeys,
          getCheckboxProps: (record) => ({
            disabled: !(
              record?.auditPermission ||
              record?.delayPermission ||
              record?.closedPermission
            ),
          }),
        }}
      />
      <DealTask
        title="审核"
        visible={visible}
        form={approveForm}
        onCancel={approveCancel}
        onFinish={approveFinish}
        confirmLoading={fetchBatchQualityCheck.loading || fetchHandleQualityCheck.loading}
      />
    </Main>
  )
}
export default QualityCheck
