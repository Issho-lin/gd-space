/*
 * @Author: linqibin
 * @Date: 2023-04-26 15:29:04
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-26 16:00:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useParams } from 'react-router-dom'
import Add from './add'
import Edit from './edit'
import Detail from './detail'

export default function () {
  const { type } = useParams<{ type: string }>()
  if (type === '1') {
    return <Add />
  } else if (type === '2') {
    return <Edit />
  }
  return <Detail />
}
