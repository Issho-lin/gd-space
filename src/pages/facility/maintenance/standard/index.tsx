/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 17:28:35
 * @Description: 巡检标准
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Tabs } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import MaintenanceStd from './std'
import MaintenanceItem from './item'
import MaintenanceLog from './log'
import type { AssetClassify } from '@/api/facility'
import type { AssetClassifyAssetTree } from '@/hooks/useApi/facility/asset/classify'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

const Configuration: React.FC = () => {
  const [active, setActive] = useState('item')

  // 获取资产下拉列表
  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { assetClassifyTree, getAssetClassifyTree } = useAssetClassifyApi()
  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])
  const filterAssetTree = useMemo<AssetClassifyAssetTree[]>(() => {
    // function setDisable(target: AssetClassify.ResAssetClassifyTree): boolean {
    //   if (target.level !== 4 && !target.hasChild) return true
    //   return false
    // }
    function generateTree(data: AssetClassify.ResAssetClassifyTree[]): AssetClassifyAssetTree[] {
      return data.map((item) => ({
        value: item.id,
        label: item.label,
        code: item.code,
        // disabled: setDisable(item),
        disabled: false,
        children: Array.isArray(item.children) ? generateTree(item?.children) : [],
      }))
    }
    return generateTree(assetClassifyTree)
  }, [assetClassifyTree])

  // 获取项目下拉列表
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const items = [
    {
      key: 'item',
      label: '保养项',
      children: <MaintenanceItem assetTree={filterAssetTree} projectOptions={projectOptions} />,
    },
    {
      key: 'std',
      label: '保养标准',
      children: <MaintenanceStd assetTree={filterAssetTree} projectOptions={projectOptions} />,
    },
    {
      key: 'log',
      label: '操作日志',
      children: <MaintenanceLog />,
    },
  ]

  return (
    <Main>
      <Tabs activeKey={active} onChange={setActive}>
        {items.map((item) => (
          <Tabs.TabPane key={item.key} tab={item.label}>
            {active === item.key && item.children}
          </Tabs.TabPane>
        ))}
      </Tabs>
    </Main>
  )
}

export default Configuration
