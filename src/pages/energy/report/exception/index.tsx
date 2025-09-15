import { Form, NewTitle, FuncButton, Button } from '@/components'
import FilterForm from './filter'
import { useCallback, useEffect, useMemo } from 'react'
import { useApi, useTable } from '@/hooks'
import dayjs from 'dayjs'
import { Table, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
import { WORK_ORDER_TYPE } from '@/pages/facility/workOrder/common/const'
// import { history } from 'umi'
const { Text, Link } = Typography
const ExceptionReportForm: React.FC = () => {
  const [filterForm] = Form.useForm()
  const { filters, updateFilters } = useTable(filterForm)
  const onSearch = useCallback(() => {
    updateFilters()
  }, [updateFilters])

  const navigate = useNavigate()

  const {
    ReportFormWorkOrder: { useReportFormWorkOrderApi },
  } = useApi('Facility')
  const { fetchWorkOrderReportExportApi, fetchWorkOrderReportApi, reportForm, workOrderLoading } =
    useReportFormWorkOrderApi()
  const filtersParams = useMemo(() => {
    return {
      ...filters,
      typeCode: WORK_ORDER_TYPE.ENERGY_ORDER, //能耗异常工单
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
    fetchWorkOrderReportApi({ ...filtersParams })
  }, [fetchWorkOrderReportApi, filtersParams])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  /**定义table clo项 */
  const handleCloClick = (record: any) => {
    navigate(
      `${location.pathname}/${record.lsh}?projectId=${record.projectId}&subType=${
        record.subType
      }&startTime=${filtersParams.startTime ?? ''}&endTime=${filtersParams.endTime ?? ''}`,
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
      dataIndex: 'workOrderTypeName',
      title: '工单类型',
    },
    {
      dataIndex: 'totalNum',
      title: '报单数',
      render: (text: string, record: any) => {
        return (
          <Link
            onClick={() => handleCloClick({ ...record, subType: '' })}
            style={{ color: '#2f73e6' }}
          >
            {text}
          </Link>
        )
      },
    },
    {
      dataIndex: 'finishedNum',
      title: '完成数',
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
      title: '未完成数',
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
      title: '完成率',
    },
  ]
  /**导出维修工单报表 */
  const onExport = useCallback(() => {
    fetchWorkOrderReportExportApi.run({ ...filtersParams, subTab: '能耗异常工单报表' })
  }, [fetchWorkOrderReportExportApi, filtersParams])
  /**自定义 table 统计行 */
  const handleSummary = (pageData: any) => {
    if (!pageData.length) return null
    const sumRow = reportForm.slice(-1)[0]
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
                  loading={fetchWorkOrderReportExportApi.loading}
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
        dataSource={reportForm.slice(0, -1)}
        pagination={false}
        summary={handleSummary}
        loading={workOrderLoading}
      />
    </Main>
  )
}
export default ExceptionReportForm
