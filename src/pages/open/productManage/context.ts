/*
 * @Author: linqibin
 * @Date: 2022-01-11 14:23:13
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 11:26:05
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import type { DetailType } from '@/api/open/productManage'

type ContextType = {
  productId?: number
  productDetail?: DetailType
  fetchProductDetail?: (params: { productId: number }) => Promise<void>
}

const Context = React.createContext<ContextType>({})

export default Context
