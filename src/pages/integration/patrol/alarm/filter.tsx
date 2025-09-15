/*
 * @Author: linqibin
 * @Date: 2023-02-14 11:05:53
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-15 15:03:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import { DatePicker } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import { HandleStatusOpt } from '../../invade/const'
import styles from './filter.module.less'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
}

const FilterForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const handleReset = () => {
    form.resetFields()
    onReset?.()
  }

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <>
      <Form layoutMode="inline" form={form} className={styles['filter-form']}>
        <Form.Item name="projectIds">
          <Select
            mode="multiple"
            options={projectOptions}
            placeholder="请选择项目"
            style={{ width: 180, height: 32 }}
            allowClear
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="status">
          <Select options={HandleStatusOpt} placeholder="请选择处理状态" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker
            placeholder={['告警起始时间', '告警截止时间']}
            style={{ width: 260 }}
          />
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
