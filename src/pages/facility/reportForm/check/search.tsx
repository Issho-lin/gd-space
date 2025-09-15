import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { DatePicker } from 'antd'
import { useEffect } from 'react'

interface IProps {
  form: FormInstanceType
  onSearch?: () => void
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }

  return (
    <Form form={form} layoutMode="inline">
      <Form.Item name="projectId">
        <Select placeholder="选择项目" options={projectOptions} style={{ width: 180 }} />
      </Form.Item>
      <Form.Item name="time">
        <DatePicker.RangePicker style={{ width: 260 }} />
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
