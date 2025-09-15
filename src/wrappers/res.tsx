/*
 * @Author: linqibin
 * @Date: 2023-05-15 14:26:03
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-23 11:08:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useWidgetStore } from '@store/widget'
import { useUserResStore, useUserStore } from '@store/user'
import { useQuery } from '@tanstack/react-query'
import { Common as CommonApi } from '@api'
import { useLocation } from '@/hooks'
import { useSubMenuStore } from '@store/menu'
import { useEffect } from 'react'
import { useProjectStore } from '@store/projects'
import { useSystemStore } from '@store/system'

interface IP {
  children: React.ReactNode
}

const ResWrapper: React.FC<IP> = ({ children }) => {
  const { pathname } = useLocation()
  const setWidgets = useWidgetStore((state) => state.setWidgets)
  const getUserInfo = useUserStore((state) => state.getUserInfo)
  const getUserRes = useUserResStore((state) => state.getUserRes)
  const subMenuMap = useSubMenuStore((state) => state.subMenuMap)
  const getProjectList = useProjectStore((state) => state.getProjectList)
  const [getSystemInfo] = useSystemStore((state) => [state.getSystemInfo])

  const { resId } = subMenuMap[pathname] ?? {}
  // 获取用户资源
  useQuery(['userRes'], async () => {
    return await getUserRes()
  })
  // 获取用户信息
  useQuery(['userInfo'], async () => {
    return await getUserInfo()
  })
  // 获取项目列表
  useQuery(['projectList'], async () => {
    return await getProjectList()
  })
  // 获取已授权控件
  useQuery(['authWidget', resId], async () => {
    if (!resId || isNaN(+resId)) {
      return null
    }
    const res = await CommonApi.fetchResOperateApi({ resId })
    const { code, data } = res
    if (code === 200 && Array.isArray(data?.operate)) {
      setWidgets(data.operate)
    }
    return data
  })

  //获取nodeType
  useQuery(['systemInfo'], async () => {
    return await getSystemInfo()
  })

  useEffect(() => {
    console.log('res...')
  }, [])

  return <>{children}</>
}

export default ResWrapper
