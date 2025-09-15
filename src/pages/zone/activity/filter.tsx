/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-02 17:35:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useProjectStore } from '@store/projects'
import { Input, DatePicker } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  const projectList = useProjectStore((state) => state.projectList)

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            placeholder="请选择项目"
            options={projectList}
            allowClear
            showSearch
            optionFilterProp="label"
            style={{ width: 220 }}
          />
        </Form.Item>
        <Form.Item name="activityName">
          <Input
            placeholder={'输入活动名称'}
            style={{
              width: 220,
            }}
          />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            style={{ width: 300 }}
            placeholder={['请输入开始时间', '请输入结束时间']}
            allowClear={false}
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
export default FilterForm
