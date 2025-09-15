/*
 * @Author: linqibin
 * @Date: 2022-03-31 08:30:10
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-12 16:20:23
 * @Description: 视频播放器
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import AliPlayer from './ali'
import Hkplayer from './hkplayer'
import EasyPlayer from './easyplayer'
// import FlvPlayer from './flv'
// import HlsPlayer from './hls'

type PropsType = {
  source?: string
  id: string
  height?: string
  beginTime?: string
  endTime?: string
  onOvertime?: (str: string) => void
  visible?: boolean
  scale?: boolean
  deviceName?: string
}

const VideoPlayer: React.FC<
  PropsType & {
    videoPlayPlugin: number
    productCode: string
  }
> = ({ productCode, ...rest }) => {
  // if (videoPlayPlugin === 1) {
  //   return <FlvPlayer {...rest} />
  // }
  // if (videoPlayPlugin === 3) {
  //   return <HlsPlayer {...rest} />
  // }

  if (productCode === 'auZ5P2Ac3ONR') {
    return <Hkplayer {...rest} />
  }
  // if (productCode === 'VIDEO_IOT_ALIYUN') {
  //   return <AliPlayer {...rest} />
  // }
  return <EasyPlayer {...rest} />
}
export default VideoPlayer
