/*
 * @Author: liuyue
 * @Date:  2023-05-29 17:48:50
 * @LastEditors: liuyue
 * @LastEditTime: 2023-05-29 17:48:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="alarmName">
          <Input placeholder="请输入告警名称" style={{ width: 190 }} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default FilterForm
