import { Form, NewTitle, Table, FuncButton, Button } from '@/components'
import FilterForm from './filter'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useColumn, useFilters, useTable } from '@/hooks'
import { filtersOptions } from './const'
import dayjs from 'dayjs'
const OutStorage: React.FC = () => {
  const {
    StashStatistical: { useStatisticalApi },
  } = useApi('Facility')
  const { total, inOutBoundPages, fetchInOutBoundPages, exportStatical, loading } = useStatisticalApi()

  const [filterForm] = Form.useForm()
  const { page, updateFilters, setPage, filters, pageNum, pageSize } = useTable(filterForm)

  // 出库状态
  const [outBoundStatus, setIsConsumables] = useState(-1)

  const filtersParams = useMemo(() => {
    return {
      ...filters,
      operationType: 2, //出库
      timeRange: undefined,
      startTime: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD')
        : undefined,
      searchKey: filters.searchKey,
      endTime: filters.timeRange ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') : undefined,
      inOutBoundType: outBoundStatus === -1 ? undefined : outBoundStatus,
    }
  }, [filters, outBoundStatus])

  const fetchList = useCallback(() => {
    fetchInOutBoundPages({ ...page, ...filtersParams })
  }, [fetchInOutBoundPages, filtersParams, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  // form搜索
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])
  const _columns = [
    {
      key: 'materialCode',
      title: '物料编号',
    },
    {
      key: 'materialClassificationName',
      title: '物料分类',
    },
    {
      key: 'materialName',
      title: '物料名称',
    },
    {
      key: 'materialSpecs',
      title: '规格',
    },
    {
      key: 'storeLocation',
      title: '库位',
    },
    {
      key: 'inOutBoundTypeName',
      title: '出库类型',
      ellipsis: true,
      filters: filtersOptions,
      onFilter: (v: number) => {
        setIsConsumables(v)
      },
      render: (text: string) => {
        return filtersOptions.find((item) => item.label === text)?.label
      },
    },
    {
      key: 'inOutBoundQty',
      title: '出库数量',
      render: (text: any, record: { thresholdLimit: any }) => {
        return (
          <div>
            {text}
            {record?.thresholdLimit && (
              <span
                style={{
                  backgroundColor: '#ffebeb',
                  borderColor: '#ffd6d7',
                  color: '#FF4D4F',
                  height: '24px',
                  padding: '0 10px',
                  lineHeight: '22px',
                  fontSize: '12px',
                  display: 'inline-block',
                  marginLeft: '6px',
                  borderRadius: '6px',
                }}
              >
                {record?.thresholdLimit}
              </span>
            )}
          </div>
        )
      },
    },
    {
      key: 'dueTime',
      title: '最近到期时间',
    },
    {
      key: 'createByName',
      title: '申请人（工号）',
      render: (_text: string, record: any) => {
        return record.createByName
      },
    },
    {
      key: 'updateTime',
      title: '提交时间',
      render: (text: string) => {
        return text ? dayjs(text).format('YYYY-MM-DD HH:mm:ss') : ''
      },
    },
  ]

  // table过滤
  const [filterColumn] = useFilters({
    _columns,
  })
  // table column
  const [columns] = useColumn({
    _columns: filterColumn,
    actions: [],
    fixed: 'left',
    width: 160,
  })
  // 导出
  const onExport = useCallback(() => {
    exportStatical.run({ ...filtersParams })
  }, [exportStatical, filtersParams])
  return (
    <>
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
                  loading={exportStatical.loading}
                >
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
        dataSource={inOutBoundPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </>
  )
}
export default OutStorage
