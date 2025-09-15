import { Drawer, Form, Button, Table } from '@components'
import { useApi, useFilters } from '@hooks'
import { DatePicker, Row } from 'antd'
import { useCallback, useEffect, useReducer } from 'react'
import dayjs from 'dayjs'
import { BusinessModule } from '@/api/energy/log'
interface IP {
  visible: boolean
  onClose: VoidFunction
  id?: number
}
const Operating: React.FC<IP> = ({ visible, onClose, id }) => {
  const { useEnergyLogApi } = useApi('EnergyLog')
  const { getOperationLog, logList, logLoading } = useEnergyLogApi()
  const [filterForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(
    () => {
      const { rangeDate } = filterForm.getFieldsValue()
      return {
        startDate: rangeDate?.[0] ? dayjs(rangeDate[0]).format('YYYY-MM-DD HH:mm:ss') : undefined,
        endDate: rangeDate?.[1] ? dayjs(rangeDate[1]).format('YYYY-MM-DD HH:mm:ss') : undefined,
      }
    },
    { startDate: undefined, endDate: undefined },
  )

  const fetchLog = useCallback(() => {
    if (id === undefined) return
    const params = {
      ...filters,
      businessModule: BusinessModule.consumptionTemplate,
      businessId: id,
    }
    getOperationLog(params)
  }, [filters, id])

  const onSearch = () => {
    updateFilters()
  }
  const onReset = () => {
    filterForm.resetFields()
    updateFilters()
  }
  const [filterColumn] = useFilters({
    _columns: [
      { key: 'creatorName', title: '姓名' },
      {
        key: 'createTime',
        title: '操作时间',
        render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      },
      {
        key: 'operationType',
        title: '操作类型',
      },
    ],
  })
  useEffect(() => {
    fetchLog()
  }, [fetchLog])
  return (
    <Drawer title="操作记录" open={visible} onClose={onClose} width={800}>
      <Form
        layoutMode="inline"
        form={filterForm}
        layout={{ labelCol: { span: 0 }, wrapperCol: { span: 24 } }}
      >
        <Row justify="end" style={{ width: '100%' }}>
          <Form.Item name="rangeDate">
            <DatePicker.RangePicker showTime />
          </Form.Item>
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={onReset}>重置</Button>
        </Row>
      </Form>
      <div style={{ marginTop: '20px' }}>
        <Table
          order
          rowKey="id"
          columns={filterColumn}
          dataSource={logList}
          pagination={false}
          loading={logLoading}
        />
      </div>
    </Drawer>
  )
}
export default Operating
