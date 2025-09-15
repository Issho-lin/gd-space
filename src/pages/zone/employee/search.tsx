/*
 * @Author: linqibin
 * @Date: 2024-09-29 17:52:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-24 08:56:13
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Select } from '@components'
import { useApi } from '@hooks'
import { useProjectStore } from '@store/projects'
import type { FormInstance } from 'antd'
import { Form, Input } from 'antd'
import { useEffect, useMemo } from 'react'

interface IProps {
  form: FormInstance
  onSearch?: VoidFunction
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const projectList = useProjectStore((state) => state.projectList)

  const {
    ZoneEnterprise: { useEnterpriseApi },
  } = useApi('Zone')
  const { getEnterprisePages, records } = useEnterpriseApi()

  const enterpriseList = useMemo(() => {
    return records.map((item) => ({ label: item.enterpriseName, value: item.id }))
  }, [records])

  const projectId = Form.useWatch('projectId', form)

  useEffect(() => {
    getEnterprisePages({ pageNum: 1, pageSize: 10000, projectId })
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
            allowClear
          />
        </Form.Item>
        <Form.Item name="enterpriseId">
          <Select
            style={{ width: 240 }}
            placeholder="请选择企业"
            options={enterpriseList}
            allowClear
          />
        </Form.Item>
        <Form.Item name="enterpriseUserName">
          <Input style={{ width: 240 }} placeholder="请输入员工姓名/手机号" />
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
