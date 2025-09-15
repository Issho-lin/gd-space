/*
 * @Author: linqibin
 * @Date: 2024-09-23 16:54:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-23 17:20:40
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ZoneMenu } from '@/api/zone'
import { buildMenuTree } from '@/utils/format'
import { getAllTreeNode } from '@/utils/tree'
import { useRequest } from 'ahooks'
import { useState } from 'react'

const reconcile = (data: any, list: any[], key: string) => {
  if (!Array.isArray(data) || !data.length) {
    return
  }
  for (let i = 0; i < data.length; i++) {
    const item = data[i]
    if (item.checked) {
      if (key === 'org') {
        list.push({
          label: item[`${key}Name`],
          value: item[`${key}Id`],
        })
      } else {
        list.push(item[`${key}Id`])
      }
    }
    reconcile(item.children, list, key)
  }
}

export function useAppletMenuApi() {
  const [appAuthRes, setAppAuthRes] = useState<any[]>([])
  const [allAppResIds, setAllAppResIds] = useState<string[]>([])
  const { runAsync: getAuthAppletMenu, data: appResIds } = useRequest(
    async (params: { projectId: number }) => {
      const res = await ZoneMenu.getAuthAppletMenuApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setAppAuthRes(buildMenuTree(data))
        setAllAppResIds(getAllTreeNode(data).map((item) => item.resId))
        const ids: any[] = []
        reconcile(data, ids, 'res')
        return ids
      }
    },
    { manual: true },
  )

  const { runAsync: saveAuthAppletMenu, loading } = useRequest(
    async (params: ZoneMenu.ReqSaveAuthAppletMenu) => {
      const res = await ZoneMenu.saveAuthAppletMenuApi(params)
      if (res.code === 200) {
        return Promise.resolve('success')
      }
      return Promise.reject(new Error('fail'))
    },
    { manual: true },
  )

  return { getAuthAppletMenu, appAuthRes, allAppResIds, appResIds, saveAuthAppletMenu, loading }
}
