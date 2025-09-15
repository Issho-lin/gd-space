/*
 * @Author: liuyue
 * @Date: 2024-06-14 17:57:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-20 14:14:11
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import type { TabsProps } from 'antd'
import { Tabs } from 'antd'
import { createContext, useCallback, useEffect, useState } from 'react'
import Content from './content'
import type { EnergyCfg } from '@/api/energy'
import { useApi } from '@hooks'
import ProjectSelect from '../../common/project'

interface IProps {
  projectId?: number
  energyList?: EnergyCfg.ResEnergyType[]
  projectName?: string
  updateList?: VoidFunction
  tabKey?: string
}

export const DefaultValuesContext = createContext<IProps>({})
const Compare: React.FC = () => {
  const [tabKey, setTabKey] = useState<string>('time')
  const [projectId, setProjectId] = useState<number>()

  const { useEnergyTypeCfgApi } = useApi('EnergyCfg')
  const { pageData, queryEnergyApi } = useEnergyTypeCfgApi()
  const fetchList = useCallback(() => {
    if (projectId) {
      queryEnergyApi.run({ projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, queryEnergyApi.run])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const items: TabsProps['items'] = [
    {
      key: 'time',
      label: '时段对比',
      children: <Content />,
    },
    {
      key: 'model',
      label: '模型对比',
      children: <Content />,
    },
    {
      key: 'subitem',
      label: '分项对比',
      children: <Content />,
    },
  ]

  return (
    <Main>
      <DefaultValuesContext.Provider value={{ projectId, energyList: pageData, tabKey }}>
        <Tabs
          defaultActiveKey="time"
          items={items}
          activeKey={tabKey}
          onChange={(v) => setTabKey(v)}
          tabBarExtraContent={{
            right: <ProjectSelect value={projectId} onChange={setProjectId} />,
          }}
        />
      </DefaultValuesContext.Provider>
    </Main>
  )
}
export default Compare
