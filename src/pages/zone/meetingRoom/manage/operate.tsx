/*
 * @Author: linqibin
 * @Date: 2024-11-06 09:05:05
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-06 09:54:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useParams } from 'react-router-dom'
import CreateMeetingRoom from './create'
import MeetingRoomDetail from './detail'

const OperateMeetingRoom: React.FC = () => {
  const { operate } = useParams<{ operate: string }>()
  if (operate === '1') {
    return <CreateMeetingRoom />
  }
  return <MeetingRoomDetail />
}
export default OperateMeetingRoom
