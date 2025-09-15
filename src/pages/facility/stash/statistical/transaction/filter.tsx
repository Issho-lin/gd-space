import { Button, ButtonSeries, Form } from '@/components'
import { Input, Select, DatePicker } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { useEffect } from 'react'
import { useApi } from '@/hooks'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch }) => {
  const { RangePicker } = DatePicker

  //仓库
  const {
    StashCheck: { useInventoryPlanApi },
  } = useApi('Facility')

  const { storehouseOptions, fetchStorehouseOptions } = useInventoryPlanApi()
  useEffect(() => {
    fetchStorehouseOptions()
  }, [fetchStorehouseOptions])
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchKey">
          <Input placeholder="单号/物料名称/编号" style={{ width: 160 }} />
        </Form.Item>
        <Form.Item name="inStorehouseId">
          <Select placeholder="选择入库仓库" style={{ width: 160 }}>
            {storehouseOptions.map((item: any) => (
              <Select.Option key={item?.id} value={item?.id}>
                {item?.storehouseName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="outStorehouseId">
          <Select placeholder="选择出库仓库" style={{ width: 160 }}>
            {storehouseOptions.map((item: any) => (
              <Select.Option key={item?.id} value={item?.id}>
                {item?.storehouseName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="timeRange">
          <RangePicker style={{ width: 250 }} placeholder={['开始日期', '结束日期']} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default FilterForm
