import type { FormInstanceType } from '@/components/form/type'
import { Button, ButtonSeries, Form } from '@components'
import { Input } from 'antd'

interface IProps {
  form: FormInstanceType
  onSearch?: VoidFunction
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <Form form={form} layoutMode="inline">
      <Form.Item name="title">
        <Input style={{ width: 220 }} placeholder="输入标题" />
      </Form.Item>
      <ButtonSeries>
        <Button onClick={onSearch} type="primary" icon="search">
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
