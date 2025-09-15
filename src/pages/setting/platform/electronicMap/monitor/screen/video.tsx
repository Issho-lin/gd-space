/*
 * @Author: linqibin
 * @Date: 2024-12-11 14:40:37
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-01 16:26:16
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useApi } from '@hooks'
import { useEffect } from 'react'
import { Easyplayer, EzuikitPlayer } from './player'
import offline from '@/assets/img/community/offline.svg'
import noSource from '@/assets/img/community/noSource.svg'
import styles from './video.module.less'

interface VideoProps {
  id: number
  name: string
}
const Video: React.FC<VideoProps> = ({ id, name }) => {
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive, videoUrl, productCode, accessToken, setVideoUrl, deviceStatus } =
    useAliyunLiveApi()

  useEffect(() => {
    setVideoUrl('')
    fetchAliyunVideoLive({ devId: id, hasEvent: false }, false, { __NO_WARNING__: true })
    // setTimeout(() => {
    //   setVideoUrl('http://10.245.3.178:81/rtp/34020000001320000001_34020000001310000001.live.flv')
    // }, 500)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const onRefresh = () => {
    setVideoUrl('')
    fetchAliyunVideoLive({ devId: id, hasEvent: false }, false, { __NO_WARNING__: true })
    // setTimeout(() => {
    //   setVideoUrl('http://10.245.3.178:81/rtp/34020000001320000001_34020000001310000001.live.flv')
    // }, 500)
  }

  if (deviceStatus === 'offline') {
    return (
      <div className={styles.offline_box}>
        <img src={offline} className={styles.icon} />
        <div className={styles.device_name}>{name}</div>
      </div>
    )
  }
  if (deviceStatus === 'noSource') {
    return (
      <div className={styles.offline_box}>
        <img src={noSource} className={styles.icon} />
        <div className={styles.device_name}>{name}</div>
      </div>
    )
  }

  if (productCode === 'VIDEO_IOT_YING_SHI_YUN') {
    return (
      <EzuikitPlayer
        id={`player_${id}`}
        url={videoUrl}
        accessToken={accessToken}
        name={name}
        onRefresh={onRefresh}
      />
    )
  }
  // if (videoUrl.startsWith('ws')) {
  //   return (
  //     <Easyplayer id={`player_${id}`} devId={id} url={videoUrl} name={name} onRefresh={onRefresh} />
  //   )
  // }

  // return <XgPlayer id={`player_${id}`} url={videoUrl} name={name} onRefresh={onRefresh} />
  return (
    <Easyplayer id={`player_${id}`} devId={id} url={videoUrl} name={name} onRefresh={onRefresh} />
  )
}
export default Video
