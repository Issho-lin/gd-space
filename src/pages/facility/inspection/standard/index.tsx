/*
 * @Author: pengli
 * @Date: 2023-07-18 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 16:51:35
 * @Description: 巡检标准
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Tabs } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import DeviceItem from './device/item'
import SpaceItem from './space/item'
import DeviceStd from './device/std/checkStd'
import SpaceStd from './space/std/checkStd'
import Log from './log/index'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

const Configuration: React.FC = () => {
  // 获取资产下拉列表
  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { assetClassifyTree, getAssetClassifyTree } = useAssetClassifyApi()
  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])
  // 获取项目下拉列表
  const { useFetchProjectOptionsApi, useFetchBuildingOptionsApi, useFetchDeviceRoomApi } =
    useApi('Common')
  const { fetchDeviceRoomOptions } = useFetchDeviceRoomApi()
  const { fetchProjectOptions, projectOptions, projectList } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  // 获取空间下拉
  const [options, setOptions] = useState<any[]>([])
  /**项目 级联下拉列表 */
  const { fetchBuildingOptions } = useFetchBuildingOptionsApi()
  useEffect(() => {
    setOptions(
      projectList.map((item) => ({
        ...item,
        isLeaf: false,
        level: 1,
      })),
    )
  }, [projectList])
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      targetOption.loading = true
      let res: any = []
      if (targetOption.level === 1) {
        const data = await fetchBuildingOptions({
          projectId: targetOption.value,
        })
        res = data?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 2,
        }))
      } else if (targetOption.level === 2) {
        res = await fetchDeviceRoomOptions({
          projectId: selectedOptions[selectedOptions.length - 2].value,
          buildingId: targetOption.value,
        })
      }
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
      setOptions((pre) => [...pre])
    },
    [fetchBuildingOptions, fetchDeviceRoomOptions],
  )
  const [active, setActive] = useState('device')
  const items = [
    {
      key: 'device',
      label: '设备检查项',
      children: (
        <DeviceItem assetClassifyTree={assetClassifyTree} projectOptions={projectOptions} />
      ),
    },
    {
      key: 'deviceStd',
      label: '设备检查标准',
      children: <DeviceStd assetClassifyTree={assetClassifyTree} projectOptions={projectOptions} />,
    },
    {
      key: 'space',
      label: '空间检查项',
      children: <SpaceItem loadData={loadData} options={options} projectOptions={projectOptions} />,
    },
    {
      key: 'spaceStd',
      label: '空间检查标准',
      children: <SpaceStd loadData={loadData} options={options} projectOptions={projectOptions} />,
    },
    {
      key: 'log',
      label: '操作日志',
      children: <Log />,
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
