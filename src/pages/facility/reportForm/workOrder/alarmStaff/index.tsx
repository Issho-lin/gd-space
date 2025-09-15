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
const AlarmStaffReportForm: React.FC = () => {
  const [filterForm] = Form.useForm()
  const { filters, updateFilters } = useTable(filterForm)

  const navigate = useNavigate()

  const {
    ReportFormWorkOrder: { useAlarmReportFormWorkOrderApi },
  } = useApi('Facility')
  const {
    alarmStaffForm,
    alarmStaffLoading,
    fetchWorkOrderAlarmStaffApi,
    fetchWorkOrderAlarmStaffExportApi,
  } = useAlarmReportFormWorkOrderApi()

  const filtersParams = useMemo(() => {
    return {
      ...filters,
      timeRange: undefined,
      startTime: filters.timeRange
        ? dayjs(filters.timeRange?.[0])?.format('YYYY-MM-DD')
        : undefined,
      endTime: filters.timeRange ? dayjs(filters.timeRange?.[1])?.format('YYYY-MM-DD') : undefined,
    }
  }, [filters])

  const fetchList = useCallback(() => {
    fetchWorkOrderAlarmStaffApi({ ...filtersParams })
  }, [fetchWorkOrderAlarmStaffApi, filtersParams])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onSearch = useCallback(() => {
    updateFilters()
  }, [updateFilters])
  /**导出维修工单报表 */
  const onExport = useCallback(() => {
    fetchWorkOrderAlarmStaffExportApi.run({
      excelName: '告警工单人员执行情况报表',
      ...filtersParams,
    })
  }, [fetchWorkOrderAlarmStaffExportApi, filtersParams])
  const handleCloClick = useCallback(
    (record: any) => {
      navigate(
        `/facilities/reportForm/workOrder/alarmStaff/form?projectId=${record.projectId}&orderType=${record.orderType}&userId=${record.userId}&startTime=${filtersParams.startTime}&endTime=${filtersParams.endTime}`,
      )
    },
    [filtersParams.endTime, filtersParams.startTime, navigate],
  )
  const columns = [
    {
      dataIndex: 'number',
      title: '序号',
    },
    {
      dataIndex: 'projectName',
      title: '项目',
    },
    {
      dataIndex: 'userName',
      title: '执行人员',
    },
    {
      dataIndex: 'totalNum',
      title: '接单数',
      render: (text: string, record: any) => {
        return (
          <Link
            onClick={() => handleCloClick({ ...record, orderType: 3 })}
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
            onClick={() => handleCloClick({ ...record, orderType: 1 })}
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
            onClick={() => handleCloClick({ ...record, orderType: 2 })}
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
  /**自定义 table 统计行 */
  const handleSummary = (pageData: any) => {
    if (!pageData.length) return null
    const sumRow = alarmStaffForm.slice(-1)[0]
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
        <SubTitle style={{ fontSize: 16 }}>告警工单人员执行情况</SubTitle>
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
                  loading={fetchWorkOrderAlarmStaffExportApi.loading}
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
        rowKey={'number'}
        columns={columns}
        dataSource={alarmStaffForm.slice(0, -1)}
        pagination={false}
        summary={handleSummary}
        loading={alarmStaffLoading}
      />
    </Main>
  )
}
export default AlarmStaffReportForm
