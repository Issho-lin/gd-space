import { FuncButton, Back, Table, Form, Button } from '@/components'
import { Row, Tag } from 'antd'
import { useApi, useTable, useLocation } from '@/hooks'
import { useCallback, useEffect, useMemo } from 'react'
import Main from '@/layouts/main'
const RForm: React.FC = () => {
  const { query } = useLocation()
  const [filterForm] = Form.useForm()
  const { page, setPage, pageNum, pageSize, filters } = useTable(filterForm)
  const {
    ReportFormWorkOrder: { useAlarmReportFormWorkOrderApi },
  } = useApi('Facility')
  const {
    total,
    alarmChildForm,
    alarmChildLoading,
    fetchWorkOrderAlarmChildApi,
    fetchWorkOrderAlarmChildExportApi,
  } = useAlarmReportFormWorkOrderApi()
  const filtersParams = useMemo(() => {
    return {
      ...filters,
      projectId: query.projectId,
      orderType: query.orderType,
      startTime: query.startTime === 'undefined' ? null : query.startTime,
      endTime: query.endTime === 'undefined' ? null : query.endTime,
    }
  }, [query, filters])
  const fetchList = useCallback(() => {
    fetchWorkOrderAlarmChildApi({ ...filtersParams, ...page })
  }, [fetchWorkOrderAlarmChildApi, filtersParams, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  /**导出维修工单子表报表 */
  const onExport = useCallback(() => {
    fetchWorkOrderAlarmChildExportApi.run({
      excelName: subTab(query.orderType),
      projectId: query.projectId,
      orderType: query.orderType,
      startTime: query.startTime === 'undefined' ? null : query.startTime,
      endTime: query.endTime === 'undefined' ? null : query.endTime,
    })
  }, [fetchWorkOrderAlarmChildExportApi, query])
  const columns = [
    {
      key: 'workCode',
      title: '工单编号',
    },
    {
      key: 'userName',
      title: '执行人员',
    },
    {
      key: 'deviceAddress',
      title: '设备地址',
      ellipsis: true,
    },
    {
      key: 'alarmTime',
      title: '告警时间',
    },
    {
      key: 'alarmLevel',
      title: '告警等级',
      render: (type: string) => {
        switch (type) {
          case 'DANGER':
            return <Tag color="error">危险</Tag>
          case 'MAJOR':
            return <Tag color="volcano">重要</Tag>
          case 'MINOR':
            return <Tag color="orange">次要</Tag>
          case 'WARN':
            return <Tag color="warning">警告</Tag>
          case 'UNSURE':
            return <Tag color="default">不确定</Tag>
          default:
            return null
        }
      },
    },
    {
      key: 'alarmPropertyName',
      title: '告警属性',
    },
    {
      key: 'deviceName',
      title: '设备名称',
    },
    {
      key: 'content',
      title: '工单内容',
      ellipsis: true,
    },
    {
      key: 'businessName',
      title: '状态',
    },
  ]
  return (
    <Main>
      <Row justify="space-between" align="middle" style={{ paddingBottom: 22 }}>
        <Back dir="rtl" text="告警工单报表" />
        <FuncButton
          code={['export']}
          render={{
            export: (
              <Button
                type="primary"
                icon="export"
                onClick={onExport}
                loading={fetchWorkOrderAlarmChildExportApi.loading}
              >
                导出
              </Button>
            ),
          }}
        />
      </Row>
      <Table
        columns={columns}
        dataSource={alarmChildForm}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={alarmChildLoading}
        // order
      />
    </Main>
  )
}
export default RForm
function subTab(subType: number) {
  switch (subType) {
    case 1:
      return '告警工单完成数报表'
    case 2:
      return '告警工单未完成数报表'
    case 3:
      return '告警工单未完成数报表'
    default:
      return '告警工单报单数报表'
  }
}
