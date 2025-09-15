/*
 * @Author: liuyue
 * @Date: 2024-12-17 18:15:10
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-19 14:22:38
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useEffect, useState } from 'react'
import type { TabsProps } from 'antd'
import { Tabs, Select } from 'antd'
import Main from '@/layouts/main'
import Table from './table'
import { useApi } from '@hooks'
import { SelectWithCache } from '@components'

const Subscribe: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const [projectId, setProjectId] = useState()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    setProjectId(projectOptions?.[0]?.value)
  }, [projectOptions])

  const [dateType, setDateType] = useState('1')
  const onChange = (key: string) => {
    setDateType(key)
  }
  const items: TabsProps['items'] = [
    {
      key: '1',
      label: '今天至第7天',
      children: <Table dateType={dateType} projectId={projectId} />,
    },
    {
      key: '2',
      label: '第8天至第14天',
      children: <Table dateType={dateType} projectId={projectId} />,
    },
  ]
  return (
    <Main>
      <SelectWithCache
        options={projectOptions}
        placeholder="请选择项目"
        style={{ width: 240 }}
        value={projectId}
        cacheKey="selectedCache_subscribe_project"
        onChange={(v) => {
          setProjectId(v)
        }}
        initValue={true}
      />
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} activeKey={dateType} />
    </Main>
  )
}
export default Subscribe
