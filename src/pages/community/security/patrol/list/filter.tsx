/*
 * @Author: linqibin
 * @Date: 2022-04-06 10:46:21
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-10 15:22:32
 * @Description: 查询表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect } from 'react'
import { Form, Select, Query, Button, NewTitle } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstanceType } from '@/components/form/type'
import { DatePicker } from 'antd'

type PropsType = {
  form: FormInstanceType
  onSearch?: (values: any) => void
}

const FilterForm: React.FC<PropsType> = ({ form, onSearch }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  return (
    <NewTitle>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            style={{ width: 160 }}
            placeholder="选择项目"
            allowClear
            options={projectOptions}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="jobTime">
          <DatePicker style={{ width: 246 }} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Query style={{ width: 220 }} placeholder="巡更任务名称" />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        查询
      </Button>
    </NewTitle>
  )
}
export default FilterForm
