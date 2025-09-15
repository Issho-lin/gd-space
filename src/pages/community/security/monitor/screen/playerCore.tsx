import { useAliplayer, useEasyplayer, useEzuikit, useHkplayer, useXgplayer } from '@hooks'
import React, { useEffect, useImperativeHandle, useMemo } from 'react'
import styles from './live.module.less'
import { useSplitScreen } from '@store/splitScreen'

interface IProps {
  src?: string
  id: string
  accessToken?: string
  onLiveStreamStop?: () => void
  onTokenRefresh?: () => void
  onDoubleClick?: VoidFunction
}

const Xgplayer: React.ForwardRefRenderFunction<any, IProps> = (
  { src, id, onTokenRefresh, onDoubleClick },
  ref,
) => {
  const type = useMemo(() => {
    return src?.endsWith('.flv') ? 'flv' : 'hls'
  }, [src])

  const { snapshot } = useXgplayer({
    id,
    url: src,
    autoplay: true,
    isLive: true,
    type,
    closeVideoClick: true,
    onTokenRefresh,
    onRetry: onTokenRefresh,
  })
  const { splitWidth, splitHeight } = useSplitScreen()
  useImperativeHandle(ref, () => ({ snapshot }))
  return (
    <div
      id={id}
      className={styles.video}
      onDoubleClick={onDoubleClick}
      style={{ width: splitWidth, height: splitHeight }}
    />
  )
}

const Aliplayer: React.ForwardRefRenderFunction<any, IProps> = (
  { src, id, onLiveStreamStop, onDoubleClick },
  ref,
) => {
  const { snapshot } = useAliplayer({
    id,
    source: src,
    autoplay: true,
    isLive: true,
    onLiveStreamStop,
    onRetry: onLiveStreamStop,
  })
  useImperativeHandle(ref, () => ({ snapshot }))
  return <div id={id} className={styles.video} onDoubleClick={onDoubleClick} />
}

const Hkplayer: React.ForwardRefRenderFunction<any, IProps> = ({ src, id, onDoubleClick }, ref) => {
  const { snapshot, player } = useHkplayer({
    id,
    url: src,
    autoplay: true,
    isLive: true,
  })
  const { splitWidth, splitHeight } = useSplitScreen()
  useImperativeHandle(ref, () => ({ snapshot }))

  useEffect(() => {
    console.log(splitWidth, splitHeight)
    if (player.current) {
      console.log('hk resize...')
      player.current.JS_Resize(splitWidth, splitHeight)
    }
  }, [splitWidth, splitHeight, player])

  return (
    <div
      id={id}
      className={styles.video}
      onDoubleClick={onDoubleClick}
      style={{ width: splitWidth, height: splitHeight }}
    />
  )
}

const EzuikitPlayer: React.ForwardRefRenderFunction<any, IProps> = (
  { src, id, onDoubleClick, accessToken },
  ref,
) => {
  const { splitWidth, splitHeight } = useSplitScreen()
  const { player, snapshot } = useEzuikit({
    id,
    url: src,
    autoplay: true,
    accessToken,
    width: splitWidth,
    height: splitHeight,
  })
  useImperativeHandle(ref, () => ({ snapshot }))

  useEffect(() => {
    console.log(splitWidth, splitHeight)
    if (player.current) {
      console.log('ezuikit resize...')
      player.current.reSize(splitWidth, splitHeight)
    }
  }, [splitWidth, splitHeight, player])

  return (
    <div
      id={id}
      className={styles.video}
      onDoubleClick={onDoubleClick}
      style={{ width: splitWidth, height: splitHeight }}
    />
  )
}

const Easyplayer: React.ForwardRefRenderFunction<any, IProps> = (
  { src, id, onDoubleClick },
  ref,
) => {
  // const { splitWidth, splitHeight } = useSplitScreen()
  const { snapshot } = useEasyplayer({
    id,
    url: src,
    autoplay: true,
  })
  useImperativeHandle(ref, () => ({ snapshot }))

  return (
    <div
      id={id}
      className={styles.video}
      onDoubleClick={onDoubleClick}
      style={{ width: '100%', height: '100%' }}
    />
  )
}

const XgplayerCore = React.memo(React.forwardRef(Xgplayer), (prev, next) => prev.src === next.src)
const AliplayerCore = React.memo(React.forwardRef(Aliplayer), (prev, next) => prev.src === next.src)
const HkplayerCore = React.memo(React.forwardRef(Hkplayer), (prev, next) => prev.src === next.src)
const EzuikitPlayerCore = React.memo(
  React.forwardRef(EzuikitPlayer),
  (prev, next) => prev.src === next.src,
)
const EasyPlayerCore = React.memo(
  React.forwardRef(Easyplayer),
  (prev, next) => prev.src === next.src,
)

export { XgplayerCore, AliplayerCore, HkplayerCore, EzuikitPlayerCore, EasyPlayerCore }
