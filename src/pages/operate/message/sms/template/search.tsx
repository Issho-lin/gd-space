import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'
import { SMS_PROVIDER_OPTIONS } from '../const'

interface IProps {
  form: FormInstanceType
  onSearch?: () => void
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }

  return (
    <Form form={form} layoutMode="inline">
      <Form.Item name="templateName">
        <Input style={{ width: 220 }} autoComplete="off" placeholder="输入短信模块名称" />
      </Form.Item>
      <Form.Item name="providerType">
        <Select
          options={SMS_PROVIDER_OPTIONS}
          style={{ width: 220 }}
          allowClear
          placeholder="选择运营商"
        />
      </Form.Item>
      <ButtonSeries>
        <Button type="primary" onClick={onSearch}>
          查询
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
