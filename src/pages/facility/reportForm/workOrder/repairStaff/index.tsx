import { Row } from 'antd'
import { SubTitle, NewTitle, FuncButton, Form, Button } from '@/components'
import FilterForm from './filter'
import { useApi, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo } from 'react'
import { Table, Typography } from 'antd'
// import { history } from 'umi'
const { Text, Link } = Typography
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
const RepairStaffReportForm: React.FC = () => {
  const [filterForm] = Form.useForm()
  const { filters, updateFilters } = useTable(filterForm)

  const navigate = useNavigate()

  const {
    ReportFormWorkOrder: { useReportFormWorkOrderApi },
  } = useApi('Facility')
  const { staffReportForm, fetchWorkStaffReportApi, fetchWorkStaffReportExportApi, staffLoading } =
    useReportFormWorkOrderApi()

  const filtersParams = useMemo(() => {
    return {
      ...filters,
      typeCode: 'WXGD000001', //维修工单
      timeRange: undefined,
      startTime: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD HH:mm:ss')
        : undefined,
      endTime: filters.timeRange
        ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD HH:mm:ss')
        : undefined,
    }
  }, [filters])

  const fetchList = useCallback(() => {
    fetchWorkStaffReportApi({ ...filtersParams })
  }, [fetchWorkStaffReportApi, filtersParams])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onSearch = useCallback(() => {
    updateFilters()
  }, [updateFilters])
  /**导出维修工单报表 */
  const onExport = useCallback(() => {
    fetchWorkStaffReportExportApi.run({ ...filtersParams, subTab: '维修工单人员执行情况报表' })
  }, [fetchWorkStaffReportExportApi, filtersParams])
  const handleCloClick = (record: any) => {
    navigate(
      `/facilities/reportForm/workOrder/repairStaff/form?projectId=${record.projectId}&subType=${record.subType}&repairStaffId=${record.repairStaffId}&startTime=${filtersParams.startTime}&endTime=${filtersParams.endTime}`,
    )
  }
  const columns = [
    {
      dataIndex: 'lsh',
      title: '序号',
    },
    {
      dataIndex: 'projectName',
      title: '项目',
    },
    {
      dataIndex: 'repairStaffName',
      title: '维修执行人员',
    },
    {
      dataIndex: 'totalNum',
      title: '维修接单数',
      render: (text: string, record: any) => {
        return (
          <Link
            onClick={() => handleCloClick({ ...record, subType: null })}
            style={{ color: '#2f73e6' }}
          >
            {text}
          </Link>
        )
      },
    },
    {
      dataIndex: 'finishedNum',
      title: '维修完成数',
      render: (text: string, record: any) => {
        return (
          <Link
            onClick={() => handleCloClick({ ...record, subType: 'finished' })}
            style={{ color: '#2f73e6' }}
          >
            {text}
          </Link>
        )
      },
    },
    {
      dataIndex: 'unFinishNum',
      title: '维修未完成数',
      render: (text: string, record: any) => {
        return (
          <Link
            onClick={() => handleCloClick({ ...record, subType: 'unfinished' })}
            style={{ color: '#2f73e6' }}
          >
            {text}
          </Link>
        )
      },
    },
    {
      dataIndex: 'finishRate',
      title: '维修完成率',
    },
  ]
  /**自定义 table 统计行 */
  const handleSummary = (pageData: any) => {
    if (!pageData.length) return null
    const sumRow = staffReportForm.slice(-1)[0]
    return (
      <Table.Summary.Row>
        <Table.Summary.Cell index={0} colSpan={3} align="center">
          合计
        </Table.Summary.Cell>
        <Table.Summary.Cell index={1}>
          <Text>{sumRow.totalNum}</Text>
        </Table.Summary.Cell>
        <Table.Summary.Cell index={2}>
          <Text>{sumRow.finishedNum}</Text>
        </Table.Summary.Cell>
        <Table.Summary.Cell index={3}>
          <Text>{sumRow.unFinishNum}</Text>
        </Table.Summary.Cell>
        <Table.Summary.Cell index={4}>
          <Text>{sumRow.finishRate}</Text>
        </Table.Summary.Cell>
      </Table.Summary.Row>
    )
  }
  return (
    <Main>
      <Row justify="space-between" align="middle">
        <SubTitle style={{ fontSize: 16 }}>维修工单人员执行情况</SubTitle>
      </Row>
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
                  loading={fetchWorkStaffReportExportApi.loading}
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
        rowKey={'lsh'}
        columns={columns}
        dataSource={staffReportForm.slice(0, -1)}
        pagination={false}
        summary={handleSummary}
        loading={staffLoading}
      />
    </Main>
  )
}
export default RepairStaffReportForm
