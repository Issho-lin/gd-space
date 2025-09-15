import { Button, ButtonSeries } from '@components'
import type { FormInstance } from 'antd'
import { DatePicker, Form, Input } from 'antd'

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
      <Form form={form} layout="inline">
        <Form.Item name="orderId">
          <Input autoComplete="off" style={{ width: 220 }} placeholder="输入订单号" />
        </Form.Item>
        <Form.Item name="userMobile">
          <Input autoComplete="off" style={{ width: 220 }} placeholder="输入手机号" />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            showTime
            format="YYYY-MM-DD HH:mm"
            style={{ width: 300 }}
            placeholder={['下单开始时间', '下单结束时间']}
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
