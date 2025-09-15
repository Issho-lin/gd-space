import { Button, ButtonSeries, Form, Select } from '@components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IProps {
  form: FormInstance
  productOp?: OptionsType[]
  onSearch?: () => void
}

const SearchForm: React.FC<IProps> = ({ form, productOp, onSearch }) => {
  return (
    <Form form={form} layoutMode="inline">
      <Form.Item name="productCode">
        <Select placeholder="选择产品" style={{ width: 220 }}>
          {productOp?.map((item) => (
            <Select.Option key={item.code} value={item.code}>
              {item.label}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item name="queryParam">
        <Input
          autoComplete="off"
          style={{ width: 260 }}
          placeholder="输入物模型名称/分类名称查询"
        />
      </Form.Item>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button
          onClick={() => {
            form.resetFields()
            onSearch?.()
          }}
        >
          重置
        </Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
