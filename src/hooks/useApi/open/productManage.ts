/*
 * @Author: linqibin
 * @Date: 2022-01-06 17:59:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 09:14:08
 * @Description: 开放平台产品管理api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { ProductManage } from '@/api/open'
import { message } from 'antd'
import { useRequest } from 'ahooks'

export function useProductManageApi() {
  const [productList, setProductList] = useState<ProductManage.ListType[]>([])
  const [total, setTotal] = useState(0)
  const [productCards, SetProductCards] = useState<ProductManage.CardType[]>([])
  const [productDetail, setProductDetail] = useState<ProductManage.DetailType>()
  const { run: fetchProductList, loading: listLoading } = useRequest(async (params: ProductManage.FetchListParams) => {
    try {
      const res = await ProductManage.fetchProductListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setProductList(
          data.data.map((item) => ({
            ...item,
            key: item.productId,
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })
  const { run: fetchProductCards, loading: cardLoading } = useRequest(async (params: ProductManage.FetchListParams) => {
    try {
      const res = await ProductManage.fetchProductCardsApi(params)
      const { code, data } = res
      if (code === 200) {
        SetProductCards(data)
      }
    } catch (err) {}
  }, { manual: true })
  const { runAsync: fetchProductDetail, loading: detailLoading } = useRequest(async (params: { productId: number }) => {
    try {
      const res = await ProductManage.fetchProductDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setProductDetail(data)
      }
    } catch (err) {}
  }, {})
  const { run: dispatchAddOrUpdateProduct, loading: confirmLoading } = useRequest(
    async (params: ProductManage.AddOrUpdateProductParams, onSuccess?: () => void) => {
      try {
        let dispatch = ProductManage.addProductApi
        if (params.productId) {
          dispatch = ProductManage.updateProductApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchDeleteProduct = useCallback(
    async (params: { productId: number }, onSuccess?: () => void) => {
      try {
        const res = await ProductManage.deleteProductApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const { run: dispatchReleaseProduct, loading: releaseLoading } = useRequest(
    async (params: { productId: number }, onSuccess?: () => void) => {
      try {
        const res = await ProductManage.releaseProductApi(params)
        const { code } = res
        if (code === 200) {
          message.success(res.message)
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    productList,
    total,
    fetchProductList,
    productDetail,
    fetchProductDetail,
    productCards,
    fetchProductCards,
    dispatchAddOrUpdateProduct,
    dispatchDeleteProduct,
    dispatchReleaseProduct,
    listLoading,
    cardLoading,
    confirmLoading,
    detailLoading,
    releaseLoading
  }
}

export function useProductFunctionAPi() {
  const [functionList, setFunctionList] = useState<ProductManage.FunctionVoType[]>([])
  const [standardFuncList, setStandardFuncList] = useState<ProductManage.StandardListType[]>([])
  const fetchFunctionByProductId = useRequest(async (params: { productId: number }) => {
    try {
      const res = await ProductManage.fetchFunctionByProductIdApi(params)
      const { code, data } = res
      if (code === 200) {
        setFunctionList(data)
      }
    } catch (err) {}
  }, { manual: true })
  const dispatchAddStandardFunc = useRequest(
    async (params: ProductManage.AddStandardFuncParams, onSuccess?: () => void) => {
      try {
        const res = await ProductManage.addStandardFuncApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchAddDefineFunc = useRequest(
    async (params: ProductManage.AddDefineFuncParams, onSuccess?: () => void) => {
      try {
        const res = await ProductManage.addDefineFuncApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const fetchStandardFuncList = useRequest(async (params: { productId: number }) => {
    try {
      const res = await ProductManage.fetchStandardFuncListApi(params)
      const { code, data } = res
      if (code === 200) {
        setStandardFuncList(data)
      }
    } catch (err) {}
  }, { manual: true })
  const dispathcUpdateFunc = useRequest(
    async (params: ProductManage.UpdateFuncParams, onSuccess?: () => void) => {
      try {
        const res = await ProductManage.updateFuncApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchDeleteFunc = useCallback(async (params: { id: number }, onSuccess?: () => void) => {
    try {
      const res = await ProductManage.deleteFuncApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (err) {}
  }, [])
  return {
    functionList,
    fetchFunctionByProductId,
    dispatchAddStandardFunc,
    dispatchAddDefineFunc,
    standardFuncList,
    fetchStandardFuncList,
    dispathcUpdateFunc,
    dispatchDeleteFunc,
  }
}

export function useRegisterDeviceApi() {
  const [total, setTotal] = useState(0)
  const [deviceList, setDeviceList] = useState<ProductManage.RegisterDeviceType[]>([])
  const fetchRegisterDeviceList = useCallback(
    async (params: ProductManage.FetchRegisterDeviceParams) => {
      try {
        const res = await ProductManage.fetchRegisterDeviceListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setDeviceList(
            data.data.map((item) => ({
              ...item,
              key: item.deviceId,
            })),
          )
        }
      } catch (err) {}
    },
    [],
  )
  return {
    total,
    fetchRegisterDeviceList,
    deviceList,
  }
}
