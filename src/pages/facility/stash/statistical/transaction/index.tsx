import { Form, NewTitle, FuncButton, Table, Button } from '@/components'
import { useCallback, useEffect, useMemo, useState } from 'react'
import FilterForm from './filter'
import { useApi, useColumn, useFilters, useTable } from '@/hooks'
import { filtersOptions } from './const'
import dayjs from 'dayjs'
const Search: React.FC = () => {
  const {
    StashMeterielTranscation: { useMaterielTranscationApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    materielTranscationPages,
    fetchMaterielTranscationPages,
    exportMaterielTranscation,
  } = useMaterielTranscationApi()

  const [filterForm] = Form.useForm()
  const { page, updateFilters, setPage, filters, pageNum, pageSize } = useTable(filterForm)

  // 出入库状态
  const [inOutBoundStatus, setIsConsumables] = useState<string | number>(-1)

  const filtersParams = useMemo(() => {
    console.log(inOutBoundStatus)
    return {
      ...filters,
      timeRange: undefined,
      startTime: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD')
        : undefined,
      endTime: filters.timeRange ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') : undefined,
      // operationType: inOutBoundStatus === -1 ? undefined : Number(inOutBoundStatus.toString().split('_')[0]),
      inOutBoundTypeKey: inOutBoundStatus === -1 ? undefined : inOutBoundStatus,
    }
  }, [filters, inOutBoundStatus])

  const fetchList = useCallback(() => {
    fetchMaterielTranscationPages({ ...page, ...filtersParams })
  }, [fetchMaterielTranscationPages, filtersParams, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const _columns = [
    {
      key: 'materialId',
      title: '单号',
    },
    {
      key: 'materialCode',
      title: '物料编码',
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
      key: 'inOutBoundTypeName',
      title: '出入库类型',
      ellipsis: true,
      filters: filtersOptions,
      onFilter: (v: string) => {
        setIsConsumables(v)
        setPage({ pageNum: 1 })
      },
      render: (text: string) => text,
    },
    {
      key: 'outStorehouseName',
      title: '出库仓库',
    },
    {
      key: 'inStorehouseName',
      title: '入库仓库',
    },
    {
      key: 'inOutBoundQty',
      title: '数量',
    },
    {
      key: 'employeeCode',
      title: '申请人(工号)',
    },
    {
      key: 'updateTime',
      title: '提交日期',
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
  // form搜索
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  // 导出
  const onExport = useCallback(() => {
    exportMaterielTranscation.run({ ...filtersParams })
  }, [exportMaterielTranscation, filtersParams])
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
                  loading={exportMaterielTranscation.loading}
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
        dataSource={materielTranscationPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        order
        loading={loading}
      />
    </>
  )
}
export default Search
