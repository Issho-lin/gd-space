import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input, Select } from 'antd'
import { CHECKROUTE_STATUS_OPTIONS } from '../const'
interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const Filter: React.FC<IP> = ({ form, onSearch }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="pathName">
          <Input autoComplete="off" placeholder="请输入巡检路线名称" style={{ width: 190 }} />
        </Form.Item>
        <Form.Item name="status">
          <Select
            placeholder="请选择巡检路线状态"
            style={{ width: 190 }}
            options={CHECKROUTE_STATUS_OPTIONS}
          />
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
export default Filter
