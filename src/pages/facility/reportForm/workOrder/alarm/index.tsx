import { Row } from 'antd'
import { Form, SubTitle, NewTitle, FuncButton, Button } from '@/components'
import FilterForm from './filter'
import { useCallback, useEffect, useMemo } from 'react'
import { useApi, useTable } from '@/hooks'
import dayjs from 'dayjs'
import { Table, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
// import { history } from 'umi'
const { Text, Link } = Typography
const AlarmReportForm: React.FC = () => {
  const [filterForm] = Form.useForm()
  const { filters, updateFilters } = useTable(filterForm)
  const onSearch = useCallback(() => {
    updateFilters()
  }, [updateFilters])

  const navigate = useNavigate()

  const {
    ReportFormWorkOrder: { useAlarmReportFormWorkOrderApi },
  } = useApi('Facility')
  const { alarmForm, fetchWorkOrderAlarmApi, fetchWorkOrderAlarmExportApi, alarmLoading } =
    useAlarmReportFormWorkOrderApi()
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
    fetchWorkOrderAlarmApi({ ...filtersParams })
  }, [fetchWorkOrderAlarmApi, filtersParams])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  /**定义table clo项 */
  const handleCloClick = useCallback(
    (record: any) => {
      navigate(
        `/facilities/reportForm/workOrder/alarm/form?projectId=${record.projectId}&orderType=${record.orderType}&startTime=${filtersParams.startTime}&endTime=${filtersParams.endTime}`,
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
      dataIndex: 'totalNum',
      title: '报单数',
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
  /**导出维修工单报表 */
  const onExport = useCallback(() => {
    fetchWorkOrderAlarmExportApi.run({ excelName: '告警工单统计报表', ...filtersParams })
  }, [fetchWorkOrderAlarmExportApi, filtersParams])
  /**自定义 table 统计行 */
  const handleSummary = (pageData: any) => {
    if (!pageData.length) return null
    const sumRow = alarmForm.slice(-1)[0]
    return (
      <Table.Summary.Row>
        <Table.Summary.Cell index={0} colSpan={2} align="center">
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
        <SubTitle style={{ fontSize: 16 }}>告警工单统计</SubTitle>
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
                  loading={fetchWorkOrderAlarmExportApi.loading}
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
        dataSource={alarmForm.slice(0, -1)}
        pagination={false}
        summary={handleSummary}
        loading={alarmLoading}
      />
    </Main>
  )
}
export default AlarmReportForm
