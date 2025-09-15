import type { FormInstanceType } from '@/components/form/type'
import { Button, ButtonSeries, Form } from '@/components'
import { Input, Cascader } from 'antd'
import type { AssetClassify } from '@/api/facility'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  assetClassifyTree: AssetClassify.ResAssetClassifyTree[]
}
const SearchForm: React.FC<IProps> = ({ onSearch, form, assetClassifyTree }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="stdName">
        <Input
          autoComplete="off"
          placeholder="请输入检查项名称"
          allowClear
          style={{ width: 220 }}
        />
      </Form.Item>
      <Form.Item name="inspectionObjectId">
        <Cascader
          style={{ width: 220 }}
          allowClear
          fieldNames={{ value: 'id' }}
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
