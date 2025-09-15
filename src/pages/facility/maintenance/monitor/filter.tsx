import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'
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
        <Form.Item name="planName">
          <Input autoComplete="off" placeholder="请输入保养计划名称" style={{ width: 190 }} />
        </Form.Item>
        <Form.Item name="taskCurrentHandlerName">
          <Input autoComplete="off" placeholder="请输入处理人" style={{ width: 190 }} />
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
