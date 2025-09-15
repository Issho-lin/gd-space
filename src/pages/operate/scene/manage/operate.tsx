/*
 * @Author: linqibin
 * @Date: 2023-04-26 10:10:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:01:25
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useParams } from 'react-router-dom'
import Add from './add'
import Edit from './edit'
import Detail from './detail'
import Copy from './copy'

export default function () {
  const { type } = useParams<{ type: string }>()
  if (type === '1') {
    return <Add />
  } else if (type === '2') {
    return <Edit />
  } else if (type === '3') {
    return <Detail />
  }
  return <Copy />
}
