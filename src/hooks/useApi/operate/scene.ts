/*
 * @Author: linqibin
 * @Date: 2023-04-19 15:32:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-08 18:26:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Scene } from '@/api/operate'
import { useCallback, useState } from 'react'
import type { DataNode } from 'antd/lib/tree'
import { useRequest } from 'ahooks'

export function useProductApi() {
  const [categoryTree, setCategoryTree] = useState<DataNode[]>([])
  const [total, setTotal] = useState(0)
  const [productList, setProductList] = useState<Scene.ProductType[]>([])

  const fetchCategoryTree = useCallback(async (params?: { projectId: number }) => {
    try {
      const res = await Scene.fetchProductTreeApi(params)
      const { code, data } = res
      if (code === 200 && Array.isArray(data)) {
        setCategoryTree([
          {
            key: 'all',
            title: '全部',
            children: data.map((item) => ({
              ...item,
              key: item.categoryId,
              title: item.categoryName,
              value: item.categoryId,
              label: item.categoryName,
              children: item.subCategoryList?.map((sub) => ({
                ...sub,
                key: sub.subCategoryId,
                title: sub.subCategoryName,
                value: sub.subCategoryId,
                label: sub.subCategoryName,
              })),
            })),
          },
        ])
      }
    } catch (error) {}
  }, [])

  const { run: fetchProductList, loading } = useRequest(
    async (params: Scene.ProductPageParams) => {
      try {
        const res = await Scene.fetchProductPageApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setProductList(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    fetchCategoryTree,
    categoryTree,
    fetchProductList,
    productList,
    total,
    loading,
  }
}

export function useDeviceApi() {
  const [productTree, setProductTree] = useState<DataNode[]>([])
  const [total, setTotal] = useState(0)
  const [deviceList, setDeviceList] = useState<Scene.DeviceType[]>([])

  const fetchProductTree = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await Scene.fetchProductTreeApi(params)
      const { code, data } = res
      if (code === 200 && Array.isArray(data)) {
        setProductTree([
          {
            key: 'all',
            title: '全部',
            children: data.map((item) => ({
              ...item,
              key: item.categoryId,
              title: item.categoryName,
              value: item.categoryId,
              label: item.categoryName,
              children: item.subCategoryList?.map((sub) => ({
                ...sub,
                key: sub.subCategoryId,
                title: sub.subCategoryName,
                value: sub.subCategoryId,
                label: sub.subCategoryName,
                children: sub.productInfo?.map((pro) => ({
                  ...pro,
                  key: pro.productId,
                  title: pro.productName,
                  value: pro.productId,
                  label: pro.productName,
                })),
              })),
            })),
          },
        ])
      }
    } catch (error) {}
  }, [])

  const { run: fetchDeviceList, loading } = useRequest(
    async (params: Scene.DevicePageParams) => {
      try {
        const res = await Scene.fetchDevicePageApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setDeviceList(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    total,
    loading,
    deviceList,
    fetchDeviceList,
    fetchProductTree,
    productTree,
  }
}

export function useThingModelApi() {
  const [events, setEvents] = useState<Scene.Events[]>([])
  const [properties, setProperties] = useState<Scene.Properties[]>([])
  const [services, setServices] = useState<Scene.Services[]>([])

  const fetchThingModel = useCallback(async (params: { productCode: string }) => {
    try {
      const res = await Scene.fetchThingModelApi(params)
      const { code, data } = res
      if (code === 200) {
        setProperties(data.properties ?? [])
        setEvents(data.events ?? [])
        setServices(data.services ?? [])
      }
    } catch (error) {}
  }, [])

  return {
    fetchThingModel,
    events,
    properties,
    services,
  }
}

export function useSceneApi() {
  const [total, setTotal] = useState(0)
  const [sceneList, setSceneList] = useState<Scene.SceneListType[]>([])
  // 分页查询
  const { run: fetchSceneList, loading } = useRequest(
    async (params: Scene.SceneListParams) => {
      try {
        const res = await Scene.fetchSceneListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setSceneList(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 创建场景
  const dispatchAddScene = useRequest(
    async (params: Scene.AddSceneParams, onSuccess?: () => void) => {
      try {
        const res = await Scene.addSceneApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 编辑场景
  const dispatchUpdateScene = useRequest(
    async (params: Scene.EditSceneParams, onSuccess?: () => void) => {
      try {
        const res = await Scene.updateSceneApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 删除场景
  const dispatchDeleteScene = useCallback(
    async (params: { sceneId: number }, onSuccess?: () => void) => {
      try {
        const res = await Scene.deleteSceneApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  // 场景详情
  const [sceneDetail, setSceneDetail] = useState<Scene.SceneDetailType>()
  // 查看场景详情
  const { run: getSceneDetail, loading: detailLoading } = useRequest(
    async (params: { sceneId: number }) => {
      try {
        const res = await Scene.getSceneDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setSceneDetail(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 启用/禁用场景
  const dispatchInvokeScene = useRequest(
    async (params: Scene.InvokeSceneParams, onSuccess?: () => void) => {
      try {
        const res = await Scene.invokeSceneApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  return {
    total,
    loading,
    sceneList,
    fetchSceneList,
    dispatchAddScene,
    dispatchUpdateScene,
    dispatchDeleteScene,
    sceneDetail,
    getSceneDetail,
    detailLoading,
    dispatchInvokeScene,
  }
}

export function useSceneTemplateApi() {
  const [total, setTotal] = useState(0)
  const [templateList, setTemplateList] = useState<Scene.SceneTemplateType[]>([])
  // 分页查询模板列表
  const { run: fetchSceneTemplateList, loading } = useRequest(
    async (params: Scene.SceneTemplateParams) => {
      try {
        const res = await Scene.fetchSceneTemplateListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setTemplateList(data.data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 创建场景模板
  const dispatchAddSceneTemplate = useRequest(
    async (params: Scene.AddTemplateParams, onSuccess?: () => void) => {
      try {
        const res = await Scene.addSceneTemplateApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 编辑场景模板
  const dispatchUpdateSceneTemplate = useRequest(
    async (params: Scene.EditTemplateParams, onSuccess?: () => void) => {
      try {
        const res = await Scene.updateSceneTemplateApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 删除场景模板
  const dispatchDeleteSceneTemplate = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await Scene.deleteSceneTemplateApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  // 场景模板详情
  const [sceneTempDetail, setSceneTempDetail] = useState<Scene.SceneTempDetailType>()
  // 查看场景模板详情
  const { run: getSceneTempDetail, loading: detailLoading } = useRequest(
    async (params: { tempId: number }) => {
      try {
        const res = await Scene.getSceneTemplateDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setSceneTempDetail(data)
        }
      } catch (error) {}
    },
    { manual: true },
  )
  // 场景模板启用/禁用
  const dispatchInvokeSceneTemplate = useRequest(
    async (params: Scene.InvokeTemplateParams, onSuccess?: () => void) => {
      try {
        const res = await Scene.invokeSceneTemplateApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )
  return {
    total,
    templateList,
    loading,
    fetchSceneTemplateList,
    dispatchAddSceneTemplate,
    dispatchUpdateSceneTemplate,
    dispatchDeleteSceneTemplate,
    sceneTempDetail,
    getSceneTempDetail,
    detailLoading,
    dispatchInvokeSceneTemplate,
  }
}
