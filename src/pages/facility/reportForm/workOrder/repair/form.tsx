import { FuncButton, Back, Table, Form, Button } from '@/components'
import { Row } from 'antd'
import { useApi, useTable, useLocation } from '@/hooks'
import { useCallback, useEffect, useMemo } from 'react'
import Main from '@/layouts/main'
const RForm: React.FC = () => {
  const { query } = useLocation()
  const [filterForm] = Form.useForm()
  const { page, setPage, pageNum, pageSize, filters } = useTable(filterForm)
  const {
    ReportFormWorkOrder: { useReportFormWorkOrderApi },
  } = useApi('Facility')
  const {
    subReportForm,
    total,
    fetchWorkOrderRepairChildApi,
    fetchWorkOrderRepairChildExportApi,
    subLoading,
  } = useReportFormWorkOrderApi()
  const filtersParams = useMemo(() => {
    return {
      ...filters,
      typeCode: 'WXGD000001', //维修工单
      projectId: query.projectId,
      subType: query.subType,
      startTime: query.startTime === 'undefined' ? null : query.startTime,
      endTime: query.endTime === 'undefined' ? null : query.endTime,
    }
  }, [query, filters])
  const fetchList = useCallback(() => {
    fetchWorkOrderRepairChildApi({ ...filtersParams, ...page })
  }, [fetchWorkOrderRepairChildApi, filtersParams, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  /**导出维修工单子表报表 */
  const onExport = useCallback(() => {
    fetchWorkOrderRepairChildExportApi.run({
      ...filtersParams,
      subTab: subTab(query.subType),
    })
  }, [fetchWorkOrderRepairChildExportApi, filtersParams, query])
  const columns = [
    {
      key: 'workCode',
      title: '工单编号',
    },
    {
      key: 'orderSource',
      title: '来源',
      render: (type: number) => {
        return type === 1 ? '内部' : '客户'
      },
    },
    {
      key: 'initiatorName',
      title: '报修人',
    },
    {
      key: 'address',
      title: '报修地址',
      ellipsis: true,
    },
    {
      key: 'createTime',
      title: '报修时间',
    },
    {
      key: 'orderTime',
      title: '接单时间',
    },
    {
      key: 'repairStaffName',
      title: '维修人',
      ellipsis: true,
    },
    {
      key: 'repairTypeName',
      title: '维修种类',
      ellipsis: true,
    },
    {
      key: 'content',
      title: '维修内容',
    },
    {
      key: 'businessName',
      title: '状态',
    },
  ]
  return (
    <Main>
      <Row justify="space-between" align="middle" style={{ paddingBottom: 22 }}>
        <Back dir="rtl" text="维修工单报表" />
        <FuncButton
          code={['export']}
          render={{
            export: (
              <Button
                type="primary"
                icon="export"
                onClick={onExport}
                loading={fetchWorkOrderRepairChildExportApi.loading}
              >
                导出
              </Button>
            ),
          }}
        />
      </Row>
      <Table
        columns={columns}
        dataSource={subReportForm}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={subLoading}
        // order
      />
    </Main>
  )
}
export default RForm
function subTab(subType: any) {
  switch (subType) {
    case 'finished':
      return '维修工单完成数报表'
    case 'unfinished':
      return '维修工单未完成数报表'
    default:
      return '维修工单报单数报表'
  }
}
