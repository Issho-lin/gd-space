import { NewTitle, FuncButton, Button, Form, Table } from '@/components'
import SearchForm from './search'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useColumns } from './const'
import { useApi, useTable } from '@/hooks'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
// import { history } from 'umi'
type filterColumns = {
  checkRange?: 1 | 2 | -1 // 核查范围,1-总部,2-项目
}
const QualityStandardPlan: React.FC = () => {
  const {
    QualityStandard: { useQualityStandardPlanApi },
  } = useApi('Facility')
  const {
    qualityStandardPlanList,
    total,
    loading,
    fetchQualityStandardList,
    fetchDeleteStandardPlan,
    fetchStandardPlanStatus,
  } = useQualityStandardPlanApi()
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [columnParams, setColumnParams] = useState<filterColumns>({})
  const filtersParams = useMemo(() => {
    return {
      ...filters,
      checkRange: columnParams.checkRange === -1 ? undefined : columnParams.checkRange,
    }
  }, [filters, columnParams])
  const fetchList = useCallback(() => {
    fetchQualityStandardList({
      ...page,
      ...filtersParams,
    })
  }, [fetchQualityStandardList, filtersParams, page])
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])
  useEffect(() => {
    fetchList()
  }, [fetchList])

  const navigate = useNavigate()

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'edit') {
        navigate(location.pathname + '/4?id=' + record.id, { state: { record } })
        return
      }
      if (type === 'detail') {
        navigate(location.pathname + '/2', { state: { record } })
        return
      }
      if (type === 'add') {
        navigate(location.pathname + '/3' + `?id=${record.id}`)
        return
      }
      if (type === 'delete') {
        fetchDeleteStandardPlan({ id: record.id }, updateFilters)
        return
      }
    },
    [fetchDeleteStandardPlan, navigate, updateFilters],
  )
  const changePlanStatus = useCallback(
    (id: number, status: number) => {
      fetchStandardPlanStatus.run({ id, planStatus: status }, updateFilters)
    },
    [updateFilters, fetchStandardPlanStatus],
  )
  const [columns] = useColumns(
    updateFilters,
    setPage,
    setColumnParams,
    changePlanStatus,
    handleAction,
  )
  const onAdd = () => {
    navigate(location.pathname + '/1')
  }
  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            showCount={2}
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增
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
        dataSource={qualityStandardPlanList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading || fetchStandardPlanStatus.loading}
      />
    </Main>
  )
}
export default QualityStandardPlan
