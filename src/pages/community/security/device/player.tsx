/*
 * @Author: linqibin
 * @Date: 2024-11-04 17:03:26
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-12 11:45:04
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
/*
 * @Author: linqibin
 * @Date: 2022-04-15 10:48:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 14:09:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useApi, useEasyplayer, useEzuikit, useHkplayer, useXgplayer } from '@/hooks'
import Volume from '../monitor/history/video/volume'
import { Icon } from '@/components'
import dayjs from 'dayjs'
import cx from 'classnames'
import { withFullScreen } from '@/hoc'
import { message } from 'antd'
import styles from './player.module.less'
import Tripod from '@/components/video/tripod'
import TalkSwitch from '@/components/video/talk'

type PropsType = {
  src: string
  onSnapshot?: (url: string, time: string) => void
  onFull?: (isFull: boolean) => void
  devId?: number
  isPtzControl?: number
}
const id = 'device-real-video-player'

const FullScreen = withFullScreen(<Icon name="full-video" color="#FFFFFF" size={18} />)

export function useVideoFull(onFull?: (isFull: boolean) => void) {
  const [isFull, setIsFull] = useState(false)
  // 全屏
  const onClickFull = useCallback(
    (full) => {
      // 系统全屏，但视频尚未全屏
      if (full && !isFull) {
        setIsFull(full)
        onFull?.(full)
        return true
      } else {
        // 系统与视频都未全屏或系统与视频都已全屏
        setIsFull(!full)
        onFull?.(!full)
        return false
      }
    },
    [isFull, onFull],
  )
  const onCheckFull = useCallback(
    (full) => {
      // console.log(full)
      // 通过系统按键退出全屏
      if (!full) {
        setIsFull(full)
        onFull?.(full)
      }
    },
    [onFull],
  )
  return {
    isFull,
    onClickFull,
    onCheckFull,
  }
}

export const Xgplayer: React.ForwardRefRenderFunction<
  any,
  {
    src?: string
    onLiveStreamStop?: () => void
    onTokenRefresh?: () => void
    onDoubleClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
  }
> = ({ src, onDoubleClick }, ref) => {
  const type = useMemo(() => {
    return src?.endsWith('.flv') ? 'flv' : 'hls'
  }, [src])
  const { player, snapshot } = useXgplayer({
    id,
    url: src,
    autoplay: true,
    isLive: true,
    type,
    width: '100%',
    height: 'calc(100% - 46px)',
  })
  // 声音
  const setVolume = useCallback(
    (volume) => {
      if (!player) {
        return
      }
      player.volume = volume
      // player.volume?.(volume)
      console.log(volume, player.volume)
    },
    [player],
  )

  useImperativeHandle(ref, () => ({ snapshot, setVolume }))

  return <div id={id} className={styles.video} onDoubleClick={onDoubleClick} />
}

export const Easyplayer: React.ForwardRefRenderFunction<
  any,
  {
    src?: string
    devId?: number
    onLiveStreamStop?: () => void
    onTokenRefresh?: () => void
    onDoubleClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
  }
> = ({ src, onDoubleClick, devId }, ref) => {
  const { player, snapshot, startTalk, stopTalk } = useEasyplayer({
    id,
    url: src,
    autoplay: true,
  })
  // 声音
  const setVolume = useCallback(
    (volume) => {
      if (!player) {
        return
      }
      player.current?.setVolume(volume)
    },
    [player],
  )

  const switchTalk = useCallback(
    async (isTalk: boolean) => {
      if (!player.current) {
        return
      }
      if (!devId) {
        return
      }
      if (isTalk) {
        // player.current.stopTalk()
        await stopTalk(devId)
      } else {
        await startTalk(devId)
      }
    },
    [devId, player, startTalk, stopTalk],
  )

  const requestFull = useCallback(
    (isFull: boolean) => {
      player.current?.setFullscreen(isFull)
    },
    [player],
  )

  useImperativeHandle(ref, () => ({ snapshot, setVolume, switchTalk, requestFull }))

  return <div id={id} className={styles.video} onDoubleClick={onDoubleClick} />
}

export const Hkplayer: React.ForwardRefRenderFunction<
  any,
  {
    src?: string
    onLiveStreamStop?: () => void
    onTokenRefresh?: () => void
    onDoubleClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
  }
> = ({ src, onDoubleClick }, ref) => {
  const { player, snapshot } = useHkplayer({
    id,
    url: src,
    autoplay: true,
    isLive: true,
  })
  // 声音
  const setVolume = useCallback(
    (volume) => {
      if (!player.current) {
        return
      }
      player.current.setVolume?.(volume * 100)
    },
    [player],
  )

  useImperativeHandle(ref, () => ({ snapshot, setVolume }))

  return <div id={id} className={styles.video} onDoubleClick={onDoubleClick} />
}

export const EzuikitPlayer: React.ForwardRefRenderFunction<
  any,
  {
    src?: string
    accessToken?: string
    onLiveStreamStop?: () => void
    onTokenRefresh?: () => void
    onDoubleClick?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void
  }
> = ({ src, onDoubleClick, accessToken }, ref) => {
  const { player, snapshot } = useEzuikit({
    id,
    url: src,
    autoplay: true,
    accessToken,
    width: 940,
    height: 550,
  })
  // 声音
  const setVolume = useCallback(
    (volume: number) => {
      if (!player.current) {
        return
      }
      if (volume === 1) {
        player.current.openSound()
      } else {
        player.current.closeSound()
      }
    },
    [player],
  )

  const switchTalk = useCallback(
    (isTalk: boolean) => {
      if (!player.current) {
        return
      }
      if (isTalk) {
        player.current.stopTalk()
      } else {
        player.current.startTalk()
      }
    },
    [player],
  )

  const requestFull = useCallback(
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
        player.current.reSize(940, 550)
        player.current.cancelFullScreen()
      }
    },
    [player],
  )

  useImperativeHandle(ref, () => ({ snapshot, setVolume, switchTalk, requestFull }))

  return <div id={id} className={styles.video} onDoubleClick={onDoubleClick} />
}

export const XgplayerCore = React.forwardRef(Xgplayer)
export const HkplayerCore = React.forwardRef(Hkplayer)
export const EzuikitPlayerCore = React.forwardRef(EzuikitPlayer)
export const EasyplayerCore = React.forwardRef(Easyplayer)

const VideoPlayer: React.FC<
  PropsType & {
    productCode?: string
    accessToken?: string
    visible?: boolean
    videoPlayPlugin?: number
  }
> = ({ visible, productCode, videoPlayPlugin, ...props }) => {
  const playerRef = useRef<any>()

  const { isFull, onCheckFull, onClickFull } = useVideoFull(props.onFull)

  const { usePtzControlApi } = useApi('SecurityVideo')
  const { dispatchPtzControl, loading: ptzLoading } = usePtzControlApi()

  const fullRef = useRef<any>()
  //   截图
  const handleScreenshot = useCallback(async () => {
    const url = await playerRef.current?.snapshot()
    if (!url || url === 'data:,') {
      message.info('设备画面未成功加载，无法抓图')
      return
    }
    if (url) {
      props.onSnapshot?.(url, dayjs().format('YYYY-MM-DD HH:mm:ss'))
    }
  }, [props])

  // 声音
  const onVolume = useCallback((volume) => {
    console.log(volume)
    playerRef.current?.setVolume(volume)
  }, [])
  // 双击
  const onDoubleClick = useCallback((e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    e.stopPropagation()
    e.preventDefault()
    fullRef.current?.handleClick()
  }, [])

  // 云台
  const onTripod = useCallback(
    (command: string, stop: number) => {
      if (!props.devId) {
        return
      }
      dispatchPtzControl({
        devId: props.devId,
        command,
        speed: 4,
        stop,
      })
    },
    [dispatchPtzControl, props.devId],
  )

  const [talkLoading, setTalkLoading] = useState(false)
  const onTalk = async (isTalk: boolean) => {
    setTalkLoading(true)
    await playerRef.current?.switchTalk?.(isTalk)
    setTalkLoading(false)
  }

  useEffect(() => {
    console.log(visible)
  }, [visible])

  useEffect(() => {
    playerRef.current?.requestFull?.(isFull)
  }, [isFull])

  return (
    <div className={cx(styles['video-container'], { [styles['full-screen']]: isFull })}>
      {
        productCode === 'auZ5P2Ac3ONR' ? (
          <HkplayerCore ref={playerRef} src={props.src} onDoubleClick={onDoubleClick} />
        ) : productCode === 'VIDEO_IOT_YING_SHI_YUN' ? (
          <EzuikitPlayerCore
            ref={playerRef}
            src={props.src}
            accessToken={props.accessToken}
            onDoubleClick={onDoubleClick}
          />
        ) : (
          <EasyplayerCore
            ref={playerRef}
            src={props.src}
            onDoubleClick={onDoubleClick}
            devId={props.devId}
          />
        )
        // props.src.startsWith('ws') ? (
        //   <EasyplayerCore
        //     ref={playerRef}
        //     src={props.src}
        //     onDoubleClick={onDoubleClick}
        //     devId={props.devId}
        //   />
        // ) : (
        //   <XgplayerCore ref={playerRef} src={props.src} onDoubleClick={onDoubleClick} />
        // )
      }
      <div className={styles.controls}>
        {props.isPtzControl === 1 && (
          <Tripod
            onMouseDown={(dir: string) => onTripod(dir, 0)}
            onMouseUp={(dir: string) => onTripod(dir, 1)}
            visible={visible}
            loading={ptzLoading}
          />
        )}
        {(productCode === 'VIDEO_IOT_YING_SHI_YUN' || videoPlayPlugin === 4) && (
          <TalkSwitch
            size={18}
            onTalk={onTalk}
            onVolume={onVolume}
            gap={24}
            talkLoading={talkLoading}
          />
        )}
        {productCode !== 'VIDEO_IOT_YING_SHI_YUN' && videoPlayPlugin !== 4 && (
          <div className={styles.icon} title="音量">
            <Volume size={18} onVolume={onVolume} />
          </div>
        )}
        {!!props.onSnapshot && (
          <div className={styles.icon} title="抓图">
            <Icon name="screenshot" color="#FFFFFF" size={18} onClick={handleScreenshot} />
          </div>
        )}
        <div className={styles.icon} title="全屏">
          <FullScreen ref={fullRef} onClick={onClickFull} onCheck={onCheckFull} />
        </div>
      </div>
    </div>
  )
}

export default VideoPlayer
