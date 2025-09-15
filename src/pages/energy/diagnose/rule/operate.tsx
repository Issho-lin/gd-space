/*
 * @Author: linqibin
 * @Date: 2023-04-26 10:10:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-04 17:42:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useParams } from 'react-router-dom'
import Add from './add'
import Edit from './edit'
import Log from './log'

export default function () {
  const { type } = useParams<{ type: string }>()
  if (type === '1') {
    return <Add />
  } else if (type === '2') {
    return <Edit />
  } else {
    return <Log />
  }
}
