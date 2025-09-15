import { FuncButton, NewTitle, Form, Table } from '@/components'
import React, { useCallback, useEffect, useState } from 'react'
import type { ResInspectionPathPage } from '@/api/facility/inspection/inspectionPath'
import { useColumns } from './const'
import { useApi, useTable } from '@/hooks'
import FilterForm from './filter'
// import { history } from 'umi'
import Detail from './detail'
import type { InspectionPath as InspPath } from '@/api/facility'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
const InspectionPath: React.FC = () => {
  const {
    InspectionPath: { useInspectionPathApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    inspectionPathPages,
    fetchInspectionPathPages,
    deleteInspectionPath,
    changeStatusInspectionPath,
    queryInspectionPath,
  } = useInspectionPathApi()

  const navigate = useNavigate()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [detailVisible, setDetailVisible] = useState<boolean>(false)
  const [detailData, setDetailData] = useState<InspPath.ResQueryInspectionPath>()
  const fetchList = useCallback(() => {
    fetchInspectionPathPages({ ...filters, ...page })
  }, [fetchInspectionPathPages, filters, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  // 搜索巡检路线列表
  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  // 修改巡检路线状态
  const changePathStatsu = useCallback(
    (record, checked) => {
      changeStatusInspectionPath.run({ id: record.id, status: +checked }, updateFilters)
    },
    [changeStatusInspectionPath, updateFilters],
  )
  // 巡检路线表单 操作
  const handleAction = (type: string, record: ResInspectionPathPage) => {
    if (type === 'overview') {
      //**查看逻辑 */
      queryInspectionPath({ id: record.id }, (data) => {
        setDetailData(data)
        setDetailVisible(true)
      })
    }
    if (type === 'edit') {
      //**编辑业务逻辑 */
      navigate(location.pathname + '/2?id=' + record.id)
    }
    if (type === 'delete') {
      //**删除业务逻辑 */
      deleteInspectionPath({ id: record.id }, () => {
        setPage({ pageNum: 1 })
        updateFilters()
      })
    }
  }
  const [columns] = useColumns(changePathStatsu, handleAction)

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            onClick={() => navigate(location.pathname + '/1')}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Detail
        visible={detailVisible}
        onClose={() => {
          setDetailVisible(false)
          setDetailData(undefined)
        }}
        detailData={detailData}
      />
      <Table
        columns={columns}
        dataSource={inspectionPathPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading || changeStatusInspectionPath.loading}
      />
    </Main>
  )
}
export default InspectionPath
