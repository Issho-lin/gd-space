/*
 * @Author: linqibin
 * @Date: 2022-03-31 17:01:00
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-20 14:55:34
 * @Description: 分屏视频播放器
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Icon } from '@/components'
import { useAliplayer, useH265, useXgplayer, useHkplayer, useEzuikit, useEasyplayer } from '@/hooks'
import dayjs from 'dayjs'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import cx from 'classnames'
import { withFullScreen } from '@/hoc'
import styles from './live.module.less'
import Volume from '@/components/video/volume'
import TalkSwitch from '@/components/video/talk'

type PropsType = {
  onDetail?: (id: string) => void
  onSnapshot?: (url: string, time: string, id: string) => void
  onPlayback?: () => void
  onCollect?: () => void
  onChangeSource?: () => void
  onCancle?: () => void
  src?: string
  control?: boolean
  id: string
  deviceName?: string
  actions?: string[]
  onVolume?: (v: number) => void
  onFullScreen?: (isFull: boolean) => void
  accessToken?: string
  canChangeSound?: boolean
  canTalk?: boolean
  onTalk?: (isTalk: boolean) => void
  width?: number | string
  height?: number | string
}

const FullScreen = withFullScreen(<Icon name="fullPage" color="#FFFFFF" size={16} />)

const Player: React.FC<
  PropsType & {
    snapshot: () => any
  }
> = ({
  onSnapshot,
  onPlayback,
  src,
  control,
  id,
  deviceName,
  actions = [],
  snapshot,
  onVolume,
  onFullScreen,
  canChangeSound = true,
  canTalk,
  onTalk,
}) => {
  // const { snapshot } = useAliplayer({
  //   id,
  //   source: src,
  //   isLive: true,
  //   autoplay: true,
  // })

  const contentRef = useRef<HTMLDivElement>(null)

  // 截图
  const handleScreenshot = useCallback(async () => {
    const url = await snapshot()
    if (url) {
      onSnapshot?.(url, dayjs().format('YYYY-MM-DD HH:mm:ss'), `${id}-container`)
    }
  }, [id, onSnapshot, snapshot])

  const [el, setEl] = useState<HTMLElement | null>(null)

  useEffect(() => {
    setEl(document.getElementById(`${id}-container`))
  }, [id])

  return (
    <div
      ref={contentRef}
      id={`${id}-container`}
      className={cx(styles['video-container'], { [styles.ready]: !!src })}
    >
      {/* <video ref={videoRef} controls={false} /> */}
      <div id={id} className={styles.video} />
      {!!src && !!control && (
        <div className={styles.control}>
          {!!deviceName && (
            <div title={deviceName} className={cx(styles['device-name'], 'text-over-ellipsis')}>
              {deviceName}
            </div>
          )}
          <div className={styles.tool}>
            {!!onSnapshot && actions?.includes('snapshot') && (
              <Icon name="screenshot" color="#FFFFFF" size={18} onClick={handleScreenshot} />
            )}
            {!!onPlayback && actions?.includes('history') && (
              <Icon name="playback" color="#FFFFFF" size={18} onClick={onPlayback} />
            )}
            {canTalk && <TalkSwitch onTalk={onTalk} onVolume={onVolume} size={18} gap={17} />}
            {!!el && (
              <>
                {canChangeSound && (
                  <Volume size={18} onVolume={onVolume} getPopupContainer={() => el} />
                )}
                <FullScreen el={el} onCheck={onFullScreen} />
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export const AliPlayer: React.FC<PropsType> = ({ src, onSnapshot, id }) => {
  const { snapshot } = useAliplayer({
    id,
    source: src,
    // width: '940px',
    // height: '550px',
    autoplay: true,
    isLive: true,
  })

  return <Player onSnapshot={onSnapshot} snapshot={snapshot} id={id} />
}

// export const HlsPlayer: React.FC<PropsType> = ({ src, onSnapshot, id }) => {
//   const { snapshot } = useVideojs({
//     id,
//     src,
//     autoplay: true,
//     isLive: true,
//     type: 'hls',
//     width: 222,
//     height: 146,
//     fluid: false,
//   })
//   return <Player onSnapshot={onSnapshot} snapshot={snapshot} id={id} />
// }

// export const FlvPlayer: React.FC<PropsType> = ({ src, onSnapshot, id }) => {
//   const { snapshot } = useVideojs({
//     id,
//     src,
//     autoplay: true,
//     isLive: true,
//     type: 'flv',
//     width: 222,
//     height: 146,
//     fluid: false,
//   })
//   return <Player onSnapshot={onSnapshot} snapshot={snapshot} id={id} />
// }

export const Xgplayer: React.FC<PropsType & { onTokenRefresh?: VoidFunction }> = ({
  src,
  onSnapshot,
  id,
  onTokenRefresh,
  ...rest
}) => {
  const type = useMemo(() => {
    return src?.endsWith('.flv') ? 'flv' : 'hls'
  }, [src])

  const { snapshot, player } = useXgplayer({
    id,
    url: src,
    autoplay: true,
    isLive: true,
    type,
    onTokenRefresh,
    onRetry: onTokenRefresh,
  })

  const onVolume = useCallback(
    (v) => {
      console.log(v)
      if (player) {
        player.volume = v
      }
    },
    [player],
  )

  return (
    <Player
      onSnapshot={onSnapshot}
      snapshot={snapshot}
      id={id}
      src={src}
      {...rest}
      onVolume={onVolume}
    />
  )
}

export const H265Player: React.FC<PropsType> = ({ id, src, onSnapshot, onVolume, ...rest }) => {
  const { snapshot } = useH265({
    id,
    src,
    width: 600 * 2,
    height: 338 * 2,
  })
  return (
    <Player
      onSnapshot={onSnapshot}
      snapshot={snapshot}
      id={id}
      src={src}
      {...rest}
      onVolume={onVolume}
    />
  )
}

export const EzuikitPlayer: React.FC<PropsType> = ({
  id,
  src,
  onSnapshot,
  accessToken,
  width = 280,
  height = 170,
  ...rest
}) => {
  const { snapshot, player } = useEzuikit({
    id,
    url: src,
    accessToken,
    width,
    height,
  })
  const onVolume = useCallback(
    (v: number) => {
      if (v === 0) {
        player.current.closeSound()
      } else {
        player.current.openSound()
      }
    },
    [player],
  )

  const onTalk = (isTalk: boolean) => {
    if (!isTalk) {
      player.current.startTalk()
    } else {
      player.current.stopTalk()
    }
  }

  const onFullScreen = useCallback(
    (isFull: boolean) => {
      if (isFull) {
        player.current.reSize(screen.width, screen.height)
        player.current.fullScreen()
        setTimeout(() => {
          if (screen.width !== innerWidth || screen.height !== innerHeight) {
            player.current.reSize(innerWidth, innerHeight)
          }
        }, 100)
      } else {
        player.current.reSize(334, 209)
        player.current.cancelFullScreen()
      }
    },
    [player],
  )

  return (
    <Player
      onSnapshot={onSnapshot}
      snapshot={snapshot}
      id={id}
      src={src}
      {...rest}
      onVolume={onVolume}
      onFullScreen={onFullScreen}
      canChangeSound={false}
      canTalk={true}
      onTalk={onTalk}
    />
  )
}

const Hkplayer: React.FC<PropsType & { onTokenRefresh?: VoidFunction }> = ({
  src,
  onSnapshot,
  id,
  ...rest
}) => {
  const { snapshot, player } = useHkplayer({
    id,
    url: src,
    autoplay: true,
    isLive: true,
  })

  const onVolume = useCallback(
    (v) => {
      console.log(v)
      if (player) {
        player.current.setVolume(v * 100)
      }
    },
    [player],
  )

  return (
    <Player
      onSnapshot={onSnapshot}
      snapshot={snapshot}
      id={id}
      src={src}
      {...rest}
      onVolume={onVolume}
    />
  )
}

const Easyplayer: React.FC<PropsType> = ({ src, onSnapshot, id, ...rest }) => {
  const { snapshot, player } = useEasyplayer({
    id,
    url: src,
    autoplay: true,
  })

  const onVolume = useCallback(
    (v: number) => {
      if (!player?.current) {
        return
      }
      player.current.setVolume(v)
    },
    [player],
  )

  return (
    <Player
      onSnapshot={onSnapshot}
      snapshot={snapshot}
      id={id}
      src={src}
      {...rest}
      onVolume={onVolume}
    />
  )
}

const VideoPlayer: React.FC<
  PropsType & {
    videoPlayPlugin?: number
    onTokenRefresh?: VoidFunction
    productCode?: string
  }
> = ({ src, productCode, ...rest }) => {
  // if (videoPlayPlugin === 1) {
  //   return <FlvPlayer {...rest} />
  // }
  // if (videoPlayPlugin === 3) {
  //   return <HlsPlayer {...rest} />
  // }
  // return <AliPlayer {...rest} />
  if (productCode === 'auZ5P2Ac3ONR') {
    return <Hkplayer src={src} {...rest} />
  }

  if (productCode === 'VIDEO_IOT_YING_SHI_YUN') {
    return <EzuikitPlayer src={src} {...rest} />
  }

  return <Easyplayer src={src} {...rest} />
}

export default React.memo(VideoPlayer, (prev, next) => prev.src === next.src)
