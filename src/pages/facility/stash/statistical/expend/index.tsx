/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:27:12
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { Form, NewTitle, Table, FuncButton, Button } from '@/components'
import { useCallback, useEffect, useMemo } from 'react'
import FilterForm from './filter'
// import { history } from 'umi'
import { useApi, useColumn, useTable } from '@/hooks'
import { _columns } from './const'
import { useNavigate } from 'react-router-dom'
const Expend: React.FC = () => {
  const {
    WorkOrderUsage: { useWorkOrderUsageApi },
  } = useApi('Facility')
  const { total, loading, workOrderUsagePages, fetchWorkOrderUsagePages, exportWorkOrderUsage } =
    useWorkOrderUsageApi()

  const navigate = useNavigate()

  const [filterForm] = Form.useForm()
  const { page, updateFilters, setPage, filters, pageNum, pageSize } = useTable(filterForm)

  const filtersParams = useMemo(() => {
    return {
      ...filters,
    }
  }, [filters])

  const fetchList = useCallback(() => {
    fetchWorkOrderUsagePages({ ...page, ...filtersParams })
  }, [fetchWorkOrderUsagePages, filtersParams, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  // form搜索
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const [columns] = useColumn({
    _columns,
    actions: ['usegeRecord'],
    fixed: 'right',
    width: 120,
    onClick: (_type: string, record: (typeof workOrderUsagePages)[0]) => {
      navigate(`/facilities/workOrder/pool/2?id=${record.id}&workCode=${record.workCode}`)
    },
  })
  // 导出工单消耗明细
  const onExport = useCallback(() => {
    exportWorkOrderUsage.run({ ...filtersParams })
  }, [exportWorkOrderUsage, filtersParams])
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
                  loading={exportWorkOrderUsage.loading}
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
        dataSource={workOrderUsagePages}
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
export default Expend
