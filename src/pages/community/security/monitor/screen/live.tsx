/*
 * @Author: linqibin
 * @Date: 2022-03-31 17:01:00
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-12 11:41:58
 * @Description: 分屏视频播放器
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, FuncButton, Icon } from '@/components'
import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import cx from 'classnames'
import { withFullScreen } from '@/hoc'
import { useVideoFull } from '../../device/player'
import styles from './live.module.less'
import { requireImage } from '@/utils/tool'
import Tripod from '@/components/video/tripod'
import { EasyPlayerCore, EzuikitPlayerCore, HkplayerCore } from './playerCore'
import dayjs from 'dayjs'
import { useApi } from '@hooks'
import { useSplitScreen } from '@store/splitScreen'

type PropsType = {
  onDetail?: () => void
  onSnapshot?: (url: string, time: string, id: string) => void
  onPlayback?: () => void
  onCollect?: () => void
  onChangeSource?: () => void
  onCancle?: () => void
  onFull?: (isFull: boolean) => void
  src?: string
  control?: boolean
  focus?: boolean
  id: string
  devId?: number
  deviceName?: string
  el?: any
  onLiveStreamStop?: () => void
  onTokenRefresh?: () => void
  active?: boolean
  isPtzControl?: number
}

const FullScreen = withFullScreen(<Icon name="full-video" title="全屏" color="#FFFFFF" size={18} />)

const VideoPlayer: React.FC<
  PropsType & {
    productCode?: string
    accessToken?: string
  }
> = (props) => {
  const { isFull, onCheckFull, onClickFull } = useVideoFull(props.onFull)

  const fullRef = useRef<any>()

  const { usePtzControlApi } = useApi('SecurityVideo')
  const { dispatchPtzControl, loading: ptzLoading } = usePtzControlApi()

  // 控件权限
  const actions = useMemo(() => {
    const arr: string[] = []
    if (!!props.onSnapshot) {
      arr.push('snapshot')
    }
    if (!!props.onCollect) {
      arr.push('collect')
    }
    if (!!props.onPlayback) {
      arr.push('history')
    }
    return arr
  }, [props.onCollect, props.onPlayback, props.onSnapshot])

  const playerRef = useRef<any>()

  // 截图
  const handleScreenshot = useCallback(async () => {
    const url = await playerRef.current?.snapshot()
    if (url) {
      props.onSnapshot?.(url, dayjs().format('YYYY-MM-DD HH:mm:ss'), `${props.id}-container`)
    }
  }, [props])

  // 双击
  const onDoubleClick = useCallback(() => {
    fullRef.current?.handleClick()
  }, [])

  // 云台
  const onTripod = useCallback(
    (command: string, stop: number) => {
      if (!props.devId) {
        return
      }
      console.log(command, props.devId)
      dispatchPtzControl({
        devId: props.devId,
        command,
        speed: 4,
        stop,
      })
    },
    [dispatchPtzControl, props.devId],
  )

  const { getFullSize, getSplitSize } = useSplitScreen()

  useEffect(() => {
    if (isFull) {
      setTimeout(() => {
        getFullSize()
      }, 500)
    } else {
      getSplitSize()
    }
  }, [getFullSize, getSplitSize, isFull])

  return (
    <div
      className={cx(styles['video-container'], {
        [styles.ready]: !!props.src,
        [styles['full-screen']]: isFull,
      })}
      id={isFull ? 'video-container-full' : `video-container-${props.id}`}
    >
      {
        props.productCode === 'auZ5P2Ac3ONR' ? (
          <HkplayerCore
            ref={playerRef}
            id={props.id}
            src={props.src}
            onDoubleClick={onDoubleClick}
          />
        ) : props.productCode === 'VIDEO_IOT_YING_SHI_YUN' ? (
          <EzuikitPlayerCore
            ref={playerRef}
            id={props.id}
            src={props.src}
            accessToken={props.accessToken}
            onDoubleClick={onDoubleClick}
          />
        ) : (
          <EasyPlayerCore
            ref={playerRef}
            id={props.id}
            src={props.src}
            onDoubleClick={onDoubleClick}
          />
        )
        // props.src?.startsWith('ws') ? (
        //   <EasyPlayerCore
        //     ref={playerRef}
        //     id={props.id}
        //     src={props.src}
        //     onDoubleClick={onDoubleClick}
        //   />
        // ) : (
        //   <XgplayerCore ref={playerRef} id={props.id} src={props.src} onDoubleClick={onDoubleClick} />
        // )
      }

      {!props.src && !!props.onChangeSource && (
        <>
          <img src={requireImage('@/assets/img/community/noSignal.png')} className={styles.empty} />
          <Button
            type="primary"
            icon="video_play"
            className={styles.button}
            onClick={props.onChangeSource}
          >
            选择视频
          </Button>
        </>
      )}
      {!!props.src && !!props.onChangeSource && (
        <span className={styles['close-icon']} onClick={props.onCancle}>
          <Icon name="close" color="#ffffff" size={20} />
        </span>
      )}
      {!!props.src && !!props.control && (
        <>
          {!!props.onDetail && (
            <div className={styles.detail} title="详情" onClick={props.onDetail}>
              <Icon name="details" color="#FFFFFF" />
            </div>
          )}
          <div className={styles.control}>
            {!!props.deviceName && (
              <div
                title={props.deviceName}
                className={cx(styles['device-name'], 'text-over-ellipsis')}
              >
                {props.deviceName}
              </div>
            )}
            <div className={styles.tool}>
              {props.isPtzControl === 1 && (
                <Tripod
                  visible={props.active}
                  onMouseDown={(dir: string) => onTripod(dir, 0)}
                  onMouseUp={(dir: string) => onTripod(dir, 1)}
                  loading={ptzLoading}
                />
              )}
              <Icon
                name="video_play"
                title="选择视频源"
                color="#FFFFFF"
                size={15}
                onClick={props.onChangeSource}
              />
              <FuncButton
                code={actions as any}
                showCount={3}
                render={{
                  snapshot: (
                    <Icon
                      name="screenshot"
                      title="抓图"
                      color="#FFFFFF"
                      size={18}
                      onClick={handleScreenshot}
                    />
                  ),
                  collect: (
                    <Icon
                      name={props.focus ? 'collect-fill' : 'collect'}
                      color="#F6B53A"
                      size={18}
                      onClick={props.onCollect}
                      title={props.focus ? '取消关注' : '关注'}
                    />
                  ),
                  history: (
                    <Icon
                      name="playback"
                      title="回放"
                      color="#FFFFFF"
                      size={18}
                      onClick={props.onPlayback}
                    />
                  ),
                }}
              />
              <FullScreen ref={fullRef} onCheck={onCheckFull} onClick={onClickFull} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default React.memo(
  VideoPlayer,
  (prev, next) => prev.src === next.src && prev.focus === next.focus && prev.active === next.active,
)
