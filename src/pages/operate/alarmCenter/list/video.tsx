/*
 * @Author: linqibin
 * @Date: 2023-02-28 17:51:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-28 10:00:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import { withFullScreen } from '@/hoc'
import { useApi, useXgplayer } from '@/hooks'
import React, { useCallback, useRef, useState } from 'react'
import { useEffect } from 'react'
import cx from 'classnames'
import styles from './video.module.less'

interface IPlayer {
  id: string
  source: string
}

const Player: React.FC<IPlayer> = ({ id, source }) => {
  // useAliplayer({
  //   id,
  //   source,
  //   isLive: true,
  //   autoplay: true,
  // })
  useXgplayer({
    id,
    url: source,
    isLive: true,
    autoplay: true,
    type: source.includes('.flv') ? 'flv' : 'hls',
  })

  return <div id={id} style={{ width: '100%', height: '100%' }} />
}

interface IP {
  id?: number
  visible: boolean
}

const FullScreen = withFullScreen(<Icon name="fullPage" title="全屏" color="#FFFFFF" size={18} />)

const Video: React.FC<IP> = ({ id, visible }) => {
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive, videoUrl, setVideoUrl } = useAliyunLiveApi()

  const ref = useRef<HTMLDivElement>(null)
  const [isFull, setIsFull] = useState(false)

  const onPlay = useCallback(() => {
    if (!id) {
      return
    }
    fetchAliyunVideoLive({ devId: id, hasEvent: false })
    // setVideoUrl('http://10.245.3.23/live/ebf94f665c405bcd90ab9a1cdd2d0bc8.live.flv')
  }, [fetchAliyunVideoLive, id])

  useEffect(() => {
    if (!visible) {
      setVideoUrl('')
    }
  }, [setVideoUrl, visible])

  return (
    <div ref={ref} className={cx(styles.item, { [styles.full]: isFull })}>
      {!videoUrl ? (
        <div className={styles['play-icon']} onClick={onPlay}>
          <Icon name="play" color="#ffffff" />
        </div>
      ) : (
        <Player id={`video-${id}`} source={videoUrl} />
      )}
      <div className={styles['exit-full']}>
        <FullScreen el={ref.current} onCheck={setIsFull} />
      </div>
    </div>
  )
}
export default Video
