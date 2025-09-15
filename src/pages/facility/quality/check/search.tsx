/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 10:18:21
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import type { FormInstanceType } from '@/components/form/type'
import { Input, TreeSelect, DatePicker, Select } from 'antd'
import { Button, ButtonSeries, Form } from '@/components'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import type { QualityConfig } from '@/api/facility'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
}
const SearchForm: React.FC<IProps> = ({ onSearch, form }) => {
  const {
    QualityCfg: { useQualityMajorApi },
  } = useApi('Facility')
  const { majorClassifyTree, getMajorClassifyTree } = useQualityMajorApi()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    getMajorClassifyTree({})
  }, [getMajorClassifyTree])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  const renderTreeNode = (data: QualityConfig.ResMajorClassifyTree[]) => {
    return data.map((item) => {
      if (item.children.length) {
        item.disabled = true
        return (
          <TreeSelect.TreeNode
            key={item.id}
            title={item.classificationName}
            value={item.id}
            disabled={item.disabled}
          >
            {renderTreeNode(item.children)}
          </TreeSelect.TreeNode>
        )
      }
      return (
        // @ts-ignore
        <TreeSelect.TreeNode
          {...item}
          key={item.id}
          title={item.classificationName}
          value={item.id}
        />
      )
    })
  }
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="checkObjectId">
        <Select
          options={projectOptions}
          placeholder="选择项目名称"
          style={{ width: 220 }}
          allowClear={false}
        />
      </Form.Item>
      <Form.Item name="checkProfessionCategoryId">
        <TreeSelect placeholder="选择专业类别" style={{ width: 220 }} allowClear={false}>
          {renderTreeNode(majorClassifyTree)}
        </TreeSelect>
      </Form.Item>
      <Form.Item name="searchKey">
        <Input autoComplete="off" placeholder="输入指标名称/核查人/编号" style={{ width: 190 }} />
      </Form.Item>
      <Form.Item name="timeRange">
        <DatePicker.RangePicker style={{ width: 250 }} placeholder={['开始日期', '结束日期']} />
      </Form.Item>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
