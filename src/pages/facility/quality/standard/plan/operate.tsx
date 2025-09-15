/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 11:30:27
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { useParams } from 'react-router-dom'
import CreatePlan from './create'
import DetailPlan from './detail/index'
import Relational from './relational'
import EditPlan from './edit'
export default function () {
  const { operate } = useParams<{ operate: string }>()

  if (`${operate}` === '1') {
    return <CreatePlan />
  }
  if (`${operate}` === '4') {
    return <EditPlan />
  }
  if (`${operate}` === '2') {
    return <DetailPlan />
  }
  if (`${operate}` === '3') {
    return <Relational />
  }
}
