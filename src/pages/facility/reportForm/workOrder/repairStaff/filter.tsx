import { useApi } from '@/hooks'
import { useEffect, useState } from 'react'
import type { FormInstance } from 'antd'
import { Form, ButtonSeries, Button } from '@/components'
import { DatePicker, Select } from 'antd'
interface IP {
  form: FormInstance
  onSearch: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch }) => {
  const { RangePicker } = DatePicker
  const [projectId, setProjectId] = useState<number>()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    ReportFormWorkOrder: { useReportFormWorkOrderApi },
  } = useApi('Facility')
  const { repairStaff, fetchRepairStaffListApi } = useReportFormWorkOrderApi()
  useEffect(() => {
    fetchRepairStaffListApi()
  }, [fetchRepairStaffListApi])

  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            placeholder="请选择项目"
            style={{ width: 160 }}
            options={projectOptions}
            value={projectId}
            onChange={(value) => {
              setProjectId(value)
            }}
          />
        </Form.Item>
        <Form.Item name="repairStaffId">
          <Select placeholder="选择维修人员" style={{ width: 125 }}>
            {repairStaff.map((item) => (
              <Select.Option key={item.id} value={item.repairStaffId}>
                {item.repairStaffName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="timeRange">
          <RangePicker style={{ width: 250 }} placeholder={['开始日期', '结束日期']} />
        </Form.Item>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            查询
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </ButtonSeries>
      </Form>
    </>
  )
}
export default FilterForm
