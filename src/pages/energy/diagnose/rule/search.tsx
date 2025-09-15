import { Button, ButtonSeries } from '@components'
import type { FormInstance } from 'antd'
import { Form, Input } from 'antd'

interface IProps {
  form: FormInstance
  onSearch?: VoidFunction
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layout="inline" form={form}>
        <Form.Item name="searchKey">
          <Input placeholder="请输入场景名称" style={{ width: 220 }} autoComplete="off" />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
