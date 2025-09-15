/*
 * @Author: liuyue
 * @Date: 2024-06-14 16:21:01
 * @LastEditors: liuyue
 * @LastEditTime: 2024-06-17 16:01:13
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { FormInstanceType } from '@/components/form/type'
import { Button, Form, Select } from '@/components'
import { Input } from 'antd'
import { useContext, useMemo } from 'react'
import { DefaultValuesContext } from '../index'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
}
const FilterForm: React.FC<IProps> = ({ form, onSearch, onReset }) => {
  const { energyList } = useContext(DefaultValuesContext)
  const energyOptions = useMemo(() => {
    return energyList?.map((v) => {
      return {
        label: v.typeName,
        value: v.id,
      }
    })
  }, [energyList])
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchParam">
          <Input placeholder="输入分项类型名称/编码" style={{ width: 220 }} autoComplete="off" />
        </Form.Item>
        <Form.Item name="typeConfigId">
          <Select options={energyOptions} placeholder="请选择能源类型" style={{ width: 180 }} />
        </Form.Item>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </Form>
    </>
  )
}
export default FilterForm
