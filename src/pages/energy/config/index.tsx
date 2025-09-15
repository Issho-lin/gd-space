/*
 * @Author: liuyue
 * @Date: 2024-05-31 17:49:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-28 09:33:06
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Tabs } from 'antd'
import type { TabsProps } from 'antd'
import Main from '@/layouts/main'
import EnergyTypeCfg from './energyType'
import EnergyItemCfg from './energyItem'
import { useApi } from '@hooks'
import { createContext, useCallback, useEffect, useState } from 'react'
import type { EnergyCfg } from '@/api/energy'
import { useLocation } from 'react-router-dom'
import EnergyChargeCfg from './energyCharge'
import EnergyConverCfg from './energyConver'
import ProjectSelect from '../common/project'

interface IProps {
  projectId?: number
  energyList?: EnergyCfg.ResEnergyType[]
  projectName?: string
  updateList?: VoidFunction
}
export const DefaultValuesContext = createContext<IProps>({})

const EnergyConfig: React.FC = () => {
  const location = useLocation()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()
  const [tabKey, setTabKey] = useState<string>()

  useEffect(() => {
    if (location.state?.key) {
      setTabKey(location.state?.key)
    }
  }, [location])

  const { useEnergyTypeCfgApi } = useApi('EnergyCfg')
  const { pageData, queryEnergyApi } = useEnergyTypeCfgApi()
  const fetchList = useCallback(() => {
    if (projectId) {
      queryEnergyApi.run({ projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  useEffect(() => {
    fetchList()
  }, [fetchList, tabKey])
  const items: TabsProps['items'] = [
    {
      key: '1',
      label: '能源类型配置',
      children: <EnergyTypeCfg />,
    },
    {
      key: '2',
      label: '分项类型配置',
      children: <EnergyItemCfg />,
    },
    {
      key: '3',
      label: '能源换算配置',
      children: <EnergyConverCfg />,
    },
    {
      key: '4',
      label: '能源计费配置',
      children: <EnergyChargeCfg />,
    },
  ]

  const onChangeProject = useCallback((id, name) => {
    setProjectId(id)
    setProjectName(name)
  }, [])
  return (
    <Main>
      <DefaultValuesContext.Provider
        value={{ projectId, energyList: pageData, projectName, updateList: fetchList }}
      >
        <Tabs
          defaultActiveKey="1"
          items={items}
          activeKey={tabKey}
          onChange={(v) => setTabKey(v)}
          tabBarExtraContent={{
            right: <ProjectSelect value={projectId} onChange={onChangeProject} />,
          }}
        />
      </DefaultValuesContext.Provider>
    </Main>
  )
}
export default EnergyConfig
