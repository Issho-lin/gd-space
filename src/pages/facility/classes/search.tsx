/*
 * @Author: linqibin
 * @Date: 2023-05-22 08:59:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-22 15:39:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Select } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  form: FormInstance
  onSearch?: () => void
  projectList?: OptionsType[]
}

const SearchForm: React.FC<IP> = ({ form, onSearch, projectList }) => {
  useEffect(() => {
    if (projectList?.length) {
      form.setFieldsValue({
        projectId: projectList[0].value,
      })
      onSearch?.()
    }
  }, [form, onSearch, projectList])

  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="projectId">
          <Select
            options={projectList}
            placeholder="选择项目名称"
            style={{ width: 220 }}
            allowClear={false}
            onChange={onSearch}
          />
        </Form.Item>
        <Form.Item name="classesName">
          <Input placeholder="输入班次名称" style={{ width: 220 }} maxLength={30} />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
    </>
  )
}
export default SearchForm
