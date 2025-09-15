/*
 * @Author: linqibin
 * @Date: 2021-11-29 15:31:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-14 17:26:56
 * @Description: 菜单设置api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Menu } from '@/api/setting'
import { buildMenuTree } from '@/utils/format'
import { useRequest } from 'ahooks'

export function useFetchMenuTreeApi() {
  const [menuTree, setMenuTree] = useState([])
  const [menuData, setMenuData] = useState<any>([])
  const fetchMenuTree = useCallback(async () => {
    try {
      const res = await Menu.fetchMenuTreeApi()
      const { code, data } = res
      if (code === 200) {
        setMenuTree(buildMenuTree(data))
        setMenuData(data)
      }
    } catch (err) {}
  }, [])
  return {
    menuTree,
    menuData,
    fetchMenuTree,
  }
}

export function useFetchMenuListApi() {
  const [menuList, setMenuList] = useState<Menu.ListType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchMenuList, loading } = useRequest(
    async (params: Menu.FetchListParams) => {
      try {
        const res = await Menu.fetchMenuListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setMenuList(
            data.data.map((item) => ({
              key: item.resId,
              ...item,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    total,
    menuList,
    fetchMenuList,
    loading,
  }
}

export function useDispatchOperateMenuApi() {
  const { run: dispatchOperateMenu, loading: confirmLoading } = useRequest(
    async (params: Menu.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Menu.dispatchAddMenuAPi
        if (params.resId) {
          dispatch = Menu.dispatchUpdateMenuApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    dispatchOperateMenu,
    confirmLoading,
  }
}

export function useDispatchInvokeMenuApi() {
  const dispatchInvokeMenu = useCallback(
    async (params: Menu.InvokeParams, config?: { onSuccess?: () => void }) => {
      try {
        const res = await Menu.dispatchInvokeMenuApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
          return true
        }
        return false
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchInvokeMenu,
  }
}

export function useFetchMenuDetailApi() {
  // const buildTree = useCallback((tree) => {
  //   return tree.map((item: { resCode: string; resName: string; sort: number }) => ({
  //     key: item.resCode,
  //     value: JSON.stringify({
  //       resName: item.resName,
  //       resCode: item.resCode,
  //       sort: item.sort,
  //     }),
  //     title: item.resName,
  //   }))
  // }, [])
  const fetchMenuDetail = useCallback(async (params: Menu.FetchDetailParams) => {
    try {
      const res = await Menu.fetchMenuDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        // return {
        //   operate: buildTree(data.operate),
        //   tab: buildTree(data.tab),
        // }
        return data
      }
    } catch (err) {}
  }, [])
  return {
    fetchMenuDetail,
  }
}

export function useAppMenuApi() {
  const { run: getAppMenuTree, data: appMenuTree } = useRequest(
    async (params?: { menuClient: number }) => {
      const res = await Menu.getAppMenuTreeApi(params)
      if (res.code === 200) {
        return buildMenuTree(res.data)
      }
    },
    { manual: true },
  )

  const addAppMenu = useRequest(
    async (params: Menu.ReqAddAppMenu, onSuccess?: VoidFunction) => {
      const res = await Menu.addAppMenuApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getAppMenuTree,
    appMenuTree,
    addAppMenu,
  }
}
