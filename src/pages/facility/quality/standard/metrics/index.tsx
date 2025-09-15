import { NewTitle, FuncButton, Button, Form, Table, Modal, Icon, Message } from '@/components'
// import { history } from 'umi'
import SearchForm from './search'
import { withImport } from '@/hoc'
import { Switch } from 'antd'
import { useApi, useColumn, useFilters, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { _columns, generationMethodOptions, enableStatusOptions, checkRangeOptions } from './const'
import type { ResStandardMetricsItem } from '@/api/facility/quality/standard'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
const Import = withImport(<Button type="primary">导入</Button>)
type filterColumns = {
  checkRange?: 1 | 2 | -1 // 核查范围,1-总部,2-项目
  enableStatus?: 0 | 1 | -1 // 启用状态,0-禁用,1-启用
  generationMethod?: 1 | 2 | -1 // 生成方式,1-按频次生成,2-手动生成
  checkPlanId?: number
}
const QualityStandardMetrics: React.FC = () => {
  const navigate = useNavigate()
  const {
    QualityStandard: { useQualityStandardMetricsApi, useQualityStandardPlanApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    standardMetricsList,
    fetchStandardMetricsList,
    fetchDeleteMetrics,
    fetchStandardMetricsStatus,
    fetchCreateMetricsTask,
    fetchMetricsimportExcelTemplate,
    fetchExportStandardMetrics,
  } = useQualityStandardMetricsApi()
  const { fetchQueryAllPlanInfo, allPlanInfo } = useQualityStandardPlanApi()
  const [columnParams, setColumnParams] = useState<filterColumns>({})
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([])
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const filtersParams = useMemo(() => {
    console.log({ filters })

    return {
      ...filters,
      ...columnParams,
      checkRange: columnParams.checkRange === -1 ? undefined : columnParams.checkRange,
      enableStatus: columnParams.enableStatus === -1 ? undefined : columnParams.enableStatus,
      generationMethod:
        columnParams.generationMethod === -1 ? undefined : columnParams.generationMethod,
      checkPlanId: columnParams.checkPlanId === -1 ? undefined : columnParams.checkPlanId,
    }
  }, [filters, columnParams])
  const fetchList = useCallback(() => {
    fetchStandardMetricsList({
      ...page,
      ...filtersParams,
    })
  }, [fetchStandardMetricsList, filtersParams, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    fetchQueryAllPlanInfo()
  }, [fetchQueryAllPlanInfo])
  // 导出
  const onExport = useCallback(() => {
    fetchExportStandardMetrics.run(filtersParams)
  }, [fetchExportStandardMetrics, filtersParams])
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])
  const changeMetricsStatus = useCallback(
    (id: number, status: number) => {
      fetchStandardMetricsStatus.run({ id, status }, updateFilters)
    },
    [updateFilters, fetchStandardMetricsStatus],
  )
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'checkPlanId',
        title: '所属计划',
        ellipsis: true,
        filters: allPlanInfo,
        onFilter: (id: number) => {
          setColumnParams((p) => ({ ...p, checkPlanId: id }))
          updateFilters()
          setPage((p: { pageNum: number; pageSize: number }) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (text: number) => {
          return allPlanInfo.find((item) => item.value === text)?.label
        },
      },
      {
        key: 'checkRange',
        title: '核查范围',
        ellipsis: true,
        filters: checkRangeOptions,
        onFilter: (n: 1 | 2) => {
          setColumnParams((p) => ({ ...p, checkRange: n }))
          updateFilters()
          setPage((p: { pageNum: number; pageSize: number }) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (text: number) => {
          return checkRangeOptions.find((item) => item.value === text)?.label
        },
      },
      { key: 'targetScore', title: '指标分数', ellipsis: true },
      {
        key: 'generationMethod',
        title: '生成任务方式',
        ellipsis: true,
        filters: generationMethodOptions,
        onFilter: (n: 1 | 2) => {
          setColumnParams((p) => ({ ...p, generationMethod: n }))
          updateFilters()
          setPage((p) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (text: number) => {
          return generationMethodOptions.find((item) => item.value === text)?.label
        },
      },
      {
        key: 'enableStatus',
        title: '启用状态',
        ellipsis: true,
        filters: enableStatusOptions,
        onFilter: (n: 0 | 1) => {
          setColumnParams((p) => ({ ...p, enableStatus: n }))
          updateFilters()
          setPage((p) => ({
            ...p,
            pageNum: 1,
          }))
        },
        render: (is: number, record: ResStandardMetricsItem) => (
          <Switch
            checked={!!is}
            autoFocus={true}
            checkedChildren="已启用"
            unCheckedChildren="已关闭"
            onChange={(checked) => changeMetricsStatus(record.id, Number(checked))}
          />
        ),
      },
    ],
  })
  const [modal, contextHolder] = Modal.useModal()
  const onAction = (action: string, record: ResStandardMetricsItem) => {
    if (action === 'delete') {
      fetchDeleteMetrics([record.id], updateFilters)
    }
    if (action === 'edit') {
      navigate(location.pathname + '/2?id=' + record.id, { state: { record } })
    }
    if (action === 'add') {
      /** 生成任务 */
      const { destroy } = modal.confirm({
        title: '是否立即生成任务?',
        okText: '确认',
        cancelText: '取消',
        centered: true,
        closeIcon: (
          <Icon
            name="close"
            onClick={(e) => {
              e.stopPropagation()
              destroy()
            }}
          />
        ),
        onOk: () => {
          fetchCreateMetricsTask.run(record.id, () => Message.success('任务生成成功', 3))
        },
      })
    }
  }
  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['edit', 'delete', 'add'],
    fixed: 'right',
    width: 160,
    onClick: onAction,
    renderCustom: {
      add: (record: (typeof standardMetricsList)[0]) =>
        record.generationMethod === 2 && record.expireFlag !== 1 ? <a>生成任务</a> : null,
    },
  })
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const handleFuncButton = (action: string) => {
    switch (action) {
      case 'batchHandle':
        if (!selectedRowKeys.length) {
          return Message.info('请先从表格中选择要删除的指标', 3)
        }
        const { destroy } = modal.confirm({
          title: '删除后计划关联指标会同步删除，是否确认删除此考核指标?',
          okText: '确认',
          cancelText: '取消',
          centered: true,
          closeIcon: (
            <Icon
              name="close"
              onClick={(e) => {
                e.stopPropagation()
                destroy()
              }}
            />
          ),
          onOk: () => {
            fetchDeleteMetrics(selectedRowKeys as number[], updateFilters)
          },
        })
        break
      case 'add':
        navigate(location.pathname + '/1')
        break
      case 'export':
        onExport()
        break

      default:
        break
    }
  }
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'import', 'export', 'batchHandle']}
            onClick={handleFuncButton}
            render={{
              batchHandle: (
                <Button
                  // disabled={!selectedRowKeys.length}
                  icon="delete"
                  onClick={() => handleFuncButton('batchHandle')}
                >
                  批量删除
                </Button>
              ),
              import: (
                <Import
                  module={'facilityQualityStandardMetrics'}
                  icon="import"
                  onDownload={fetchMetricsimportExcelTemplate}
                  onSuccess={updateFilters}
                />
              ),
            }}
          />
        }
      >
        <SearchForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={standardMetricsList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        rowSelection={{
          onChange: onSelectChange,
          selectedRowKeys,
        }}
        loading={loading || fetchStandardMetricsStatus.loading}
      />
      {contextHolder}
    </Main>
  )
}
export default QualityStandardMetrics
