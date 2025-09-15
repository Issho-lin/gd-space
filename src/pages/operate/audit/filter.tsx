/*
 * @Author: linqibin
 * @Date: 2022-08-05 08:58:48
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-12 14:43:46
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect } from 'react'
import { Form, Query, Select } from '@/components'
import { DatePicker } from 'antd'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'

const FilterForm: React.FC<{
  form: FormInstance
}> = ({ form }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="projectId">
        <Select
          style={{ width: 180 }}
          options={projectOptions}
          placeholder="请选择项目"
          allowClear
          showSearch
          optionFilterProp="label"
        />
      </Form.Item>
      <Form.Item name="time">
        <DatePicker.RangePicker style={{ width: 240 }} />
      </Form.Item>
      <Form.Item name="searchKey">
        <Query placeholder="姓名/手机号" width={180} />
      </Form.Item>
    </Form>
  )
}
export default FilterForm
