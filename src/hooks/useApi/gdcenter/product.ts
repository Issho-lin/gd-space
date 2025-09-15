/*
 * @Author: linqibin
 * @Date: 2023-03-22 17:26:46
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-22 17:29:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Product } from '@/api/gdcenter'

export function useProductMngApi() {
  const [total, setTotal] = useState(0)
  const [productList, setProductList] = useState<Product.ProductListType[]>([])
  const fetchProductList = useCallback(async (params: Product.ProductListParams) => {
    try {
      const res = await Product.fetchProductListApi(params)
      const { code, data } = res
      if (code) {
        setTotal(data.total)
        setProductList(data.data)
      }
    } catch (error) {}
  }, [])
  return {
    total,
    productList,
    fetchProductList,
  }
}
