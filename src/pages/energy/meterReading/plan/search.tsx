/*
 * @Author: linqibin
 * @Date: 2024-08-16 15:07:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-23 10:34:17
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Select } from '@components'
import { DatePicker, Form, type FormInstance, Input } from 'antd'
import { METER_TYPE_OPTIONS } from './const'

interface IProps {
  form: FormInstance
  onSearch: () => void
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const onReset = () => {
    form.resetFields()
    onSearch()
  }
  return (
    <>
      <Form form={form} layout="inline">
        <Form.Item name="planName">
          <Input placeholder="输入计划名称" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="meterType">
          <Select placeholder="选择表类型" options={METER_TYPE_OPTIONS} style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            placeholder={['生效周期开始', '生效周期结束']}
            style={{ width: 280 }}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
