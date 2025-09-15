/*
 * @Author: linqibin
 * @Date: 2023-07-25 09:45:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 17:07:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useParams } from 'react-router-dom'
import CreateSupplier from './create'
import SupplierDetail from './detail'
import EditSupplier from './edit'
import SupplierType from './type'

export default function () {
  const { operate } = useParams<{ operate: string }>()

  if (`${operate}` === '1') {
    return <CreateSupplier action="add" />
  } else if (`${operate}` === '2') {
    return <EditSupplier />
  } else if (`${operate}` === '3') {
    return <SupplierDetail />
  }
  return <SupplierType />
}
