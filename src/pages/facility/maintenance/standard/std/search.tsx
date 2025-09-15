import { Input, Cascader } from 'antd'
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import type { AssetClassifyAssetTree } from '@/hooks/useApi/facility/asset/classify'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  assetClassifyTree: AssetClassifyAssetTree[]
  placeholder: string
}
const SearchForm: React.FC<IProps> = ({ form, onSearch, assetClassifyTree, placeholder }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="content">
        <Input autoComplete="off" placeholder={placeholder} allowClear style={{ width: 220 }} />
      </Form.Item>
      <Form.Item name="assetClassificationId">
        <Cascader
          style={{ width: 220 }}
          allowClear
          options={assetClassifyTree}
          placeholder="请选择资产品类"
        />
      </Form.Item>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
