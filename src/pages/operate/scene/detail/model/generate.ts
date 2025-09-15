/*
 * @Author: linqibin
 * @Date: 2023-04-23 16:53:36
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-26 16:27:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { arrUnique } from '@/utils/array'
import type { CommonProduct } from './context'

// type SubCategoryType = {
//   subCategoryId: string
//   subCategoryName: string
// }

type ProductType = {
  productId: number
  productCode: string
  productName: string
}

export const generateProductTree = (list: CommonProduct[]) => {
  // const subCategoryList = arrUnique(
  //   list.map((item) => ({
  //     subCategoryId: item.subCategoryId,
  //     subCategoryName: item.subCategoryName,
  //   })),
  //   'subCategoryId',
  // ) as SubCategoryType[]

  // return subCategoryList.map((item) => ({
  //   ...item,
  //   key: item.subCategoryId,
  //   title: item.subCategoryName,
  //   children: arrUnique(
  //     list
  //       .filter((o) => o.subCategoryId === item.subCategoryId)
  //       .map((o) => ({
  //         ...o,
  //         key: o.productId,
  //         title: o.productName,
  //       })),
  //     'productId',
  //   ) as typeof list,
  // }))
  return [
    {
      key: 'all',
      title: '全部',
      children: arrUnique(
        list.map((item) => ({
          ...item,
          key: item.productId,
          title: item.productName,
        })),
      ),
    },
  ]
}

export const generateDeviceTree = (list: CommonProduct[]) => {
  const productList = arrUnique(
    list.map((item) => ({
      productCode: item.productCode,
      productName: item.productName,
      productId: item.productId,
    })),
    'productId',
  ) as ProductType[]

  return productList.map((item) => ({
    ...item,
    key: item.productCode,
    title: item.productName,
    children: arrUnique(
      list
        .filter((o) => o.productId === item.productId)
        .map((o) => ({
          ...o,
          key: o.devId,
          title: o.deviceName,
        })),
      'devId',
    ) as typeof list,
  }))
}
