import { Button, ButtonSeries } from '@components'
import type { FormInstance } from 'antd'
import { DatePicker, Form } from 'antd'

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
        <Form.Item name="time">
          <DatePicker.RangePicker
            style={{ width: 420 }}
            placeholder={['异常起始时间', '异常截止时间']}
          />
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
