/*
 * @Author: linqibin
 * @Date: 2022-12-21 11:46:00
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-29 15:36:33
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import { DatePicker, Input } from 'antd'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { useCallback, useEffect } from 'react'

interface IP {
  onSearch?: () => void
  onReset?: () => void
  form: FormInstance
}

const FilterForm: React.FC<IP> = ({ onReset, onSearch, form }) => {
  const { useFireProjectApi } = useApi('FireConfig')
  const { fetchFireProjectOpt, fireProjectOpt } = useFireProjectApi()

  useEffect(() => {
    fetchFireProjectOpt()
  }, [fetchFireProjectOpt])

  useEffect(() => {
    if (!fireProjectOpt.length) {
      return
    }
    const cur = fireProjectOpt[0]
    form.setFieldsValue({
      projectId: cur.value,
    })
    onSearch?.()
  }, [fireProjectOpt, form, onSearch])

  const handleReset = useCallback(() => {
    if (!fireProjectOpt.length) {
      form.resetFields()
      return
    }
    const cur = fireProjectOpt[0]
    form.setFieldsValue({
      projectId: cur.value,
      time: undefined,
      searchKey: undefined,
    })
    onReset?.()
  }, [fireProjectOpt, form, onReset])
  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="projectId">
          <Select options={fireProjectOpt} placeholder="请选择项目" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker style={{ width: 240 }} placeholder={['开始时间', '截止时间']} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="请输入设备名称" style={{ width: 180 }} />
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
