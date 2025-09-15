/*
 * @Author: linqibin
 * @Date: 2023-09-11 09:48:31
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-11 11:25:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IProps {
  form: FormInstance
  onSearch?: VoidFunction
  projectOptions?: OptionsType[]
}

const SearchForm: React.FC<IProps> = ({ form, onSearch, projectOptions }) => {
  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="projectId">
          <Select
            placeholder="请选择项目"
            options={projectOptions}
            style={{ width: 220 }}
            allowClear
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入告警规则名称" style={{ width: 220 }} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button onClick={onSearch} type="primary" icon="search">
          查询
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
