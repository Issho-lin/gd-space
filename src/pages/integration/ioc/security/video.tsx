/*
 * @Author: linqibin
 * @Date: 2023-02-28 17:51:41
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-02 15:33:33
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@/components'
import { withFullScreen } from '@/hoc'
import { useApi, useEzuikit, useHkplayer, useXgplayer } from '@/hooks'
import React, { useCallback, useMemo, useRef, useState } from 'react'
import { useEffect } from 'react'
import cx from 'classnames'
import styles from './video.vw.module.less'

interface IPlayer {
  id: string
  source: string
  accessToken?: string
  isFull?: boolean
  onTokenRefresh?: () => void
}

const Xgplayer: React.FC<IPlayer> = ({ id, source, onTokenRefresh }) => {
  const type = useMemo(() => {
    return source?.endsWith('.flv') ? 'flv' : 'hls'
  }, [source])

  useXgplayer({
    id,
    url: source,
    autoplay: true,
    volume: 0,
    isLive: true,
    type,
    closeVideoClick: true,
    onTokenRefresh,
    onRetry: onTokenRefresh,
  })

  return <div id={id} style={{ width: '100%', height: '100%' }} />
}

const Hkplayer: React.FC<IPlayer> = ({ id, source }) => {
  useHkplayer({
    id,
    url: source,
    autoplay: true,
    volume: 0,
    isLive: true,
  })

  return <div id={id} style={{ width: '100%', height: '100%' }} />
}

const EzuikitPlayer: React.FC<IPlayer> = ({ id, source, accessToken, isFull }) => {
  const { player } = useEzuikit({
    id,
    url: source,
    autoplay: true,
    accessToken,
  })
  const width = useRef(0)
  const height = useRef(0)

  useEffect(() => {
    const dom = document.getElementById(id)
    if (dom) {
      width.current = dom.clientWidth
      height.current = dom.clientHeight
    }
  }, [id])

  useEffect(() => {
    if (isFull) {
      player.current.reSize(screen.width, screen.height)
      player.current.fullScreen()
      setTimeout(() => {
        if (isFull && (screen.width !== innerWidth || screen.height !== innerHeight)) {
          player.current.reSize(innerWidth, innerHeight)
        }
      }, 100)
    } else {
      player.current.reSize(width.current, height.current)
      player.current.cancelFullScreen()
    }
  }, [isFull, player])

  return <div id={id} style={{ width: '100%', height: '100%' }} />
}

interface IP {
  id: number
  name?: string
  shouldplay: boolean
  style?: React.CSSProperties
}

const FullScreen = withFullScreen(<Icon name="fullPage" title="全屏" color="#FFFFFF" size={18} />)

const Video: React.FC<IP> = ({ id, name, shouldplay, style }) => {
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive, videoUrl, setVideoUrl, productCode, accessToken } =
    useAliyunLiveApi()
  const timer = useRef(0)

  useEffect(() => {
    if (shouldplay) {
      if (timer.current) {
        clearTimeout(timer.current)
      }
      timer.current = window.setTimeout(() => {
        fetchAliyunVideoLive({ devId: id }, true, { __NO_SURVEY__: true })
        timer.current = 0
      }, 500)
    } else {
      setVideoUrl('')
    }
  }, [fetchAliyunVideoLive, id, setVideoUrl, shouldplay])

  const ref = useRef<HTMLDivElement>(null)
  const [isFull, setIsFull] = useState(false)

  const onRefresh = useCallback(() => {
    setVideoUrl('')
    setTimeout(() => {
      fetchAliyunVideoLive({ devId: id })
    }, 500)
  }, [fetchAliyunVideoLive, id, setVideoUrl])

  useEffect(() => {
    return () => {
      if (timer.current) {
        clearTimeout(timer.current)
        timer.current = 0
      }
    }
  }, [])

  return (
    <div ref={ref} className={cx(styles.item, { [styles.full]: isFull })} style={style}>
      <div className={styles['play-icon']} style={{ display: !videoUrl ? 'flex' : 'none' }}>
        <Icon name="play" color="#ffffff" />
      </div>
      {productCode === 'auZ5P2Ac3ONR' ? (
        <Hkplayer id={`video-${id}`} source={videoUrl} />
      ) : productCode === 'VIDEO_IOT_YING_SHI_YUN' ? (
        <EzuikitPlayer
          id={`video-${id}`}
          source={videoUrl}
          accessToken={accessToken}
          isFull={isFull}
        />
      ) : (
        <Xgplayer id={`video-${id}`} source={videoUrl} />
      )}
      {!!name && <div className={styles.name}>{name}</div>}
      {isFull && (
        <div className={styles['exit-full']}>
          <FullScreen el={ref.current} onCheck={setIsFull} />
          <Icon name="refresh" title="刷新" color="#FFFFFF" size={18} onClick={onRefresh} />
        </div>
      )}
      <div className={styles.mask}>
        <FullScreen el={ref.current} onCheck={setIsFull} />
        <Icon name="refresh" title="刷新" color="#FFFFFF" size={18} onClick={onRefresh} />
      </div>
    </div>
  )
}
export default React.memo(Video, (prev, next) => prev.shouldplay === next.shouldplay)
