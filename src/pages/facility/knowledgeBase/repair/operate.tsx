/*
 * @Author: linqibin
 * @Date: 2023-08-04 15:58:44
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-16 17:02:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useParams } from 'react-router-dom'
import Create from '../device/create'
import Detail from '../device/detail'

export default function () {
  const { operate } = useParams<{ operate: string }>()
  if (`${operate}` === '1') {
    return <Create repoType="REPAIR" />
  }
  return <Detail />
}
