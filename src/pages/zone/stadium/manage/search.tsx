/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:03:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-22 14:52:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Select } from '@components'
import { useApi } from '@hooks'
import { useProjectStore } from '@store/projects'
import type { FormInstance } from 'antd'
import { Form, Input } from 'antd'
import { useEffect } from 'react'

interface IProps {
  form: FormInstance
  onSearch?: VoidFunction
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const projectList = useProjectStore((state) => state.projectList)

  const {
    ZoneEnterprise: { useEnterpriseList },
  } = useApi('Zone')
  const { getEnterpriseList, enterpriseList } = useEnterpriseList()

  const projectId = Form.useWatch('projectId', form)

  useEffect(() => {
    getEnterpriseList({ projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form form={form} layout="inline">
        <Form.Item name="projectId">
          <Select
            style={{ width: 240 }}
            placeholder="请选择项目"
            options={projectList}
            onChange={() => form.resetFields(['enterpriseId'])}
            allowClear
          />
        </Form.Item>
        <Form.Item name="enterpriseId">
          <Select
            options={enterpriseList}
            style={{ width: 240 }}
            placeholder="请选择企业主体"
            showSearch
            optionFilterProp="label"
            allowClear
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input autoComplete="off" style={{ width: 240 }} placeholder="输入场馆名称" />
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
export default SearchForm
