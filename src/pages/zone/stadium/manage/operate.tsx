/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:24:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-04 17:27:09
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useParams } from 'react-router-dom'
import CreateStadium from './create'
import StadiumAdmin from './admin'
import StadiumDetail from './detail'

const StatiumOperate: React.FC = () => {
  const { operate } = useParams<{ operate: string }>()
  if (operate === '1' || operate === '2') {
    return <CreateStadium />
  }
  if (operate === '3') {
    return <StadiumDetail />
  }
  return <StadiumAdmin />
}
export default StatiumOperate
