/*
 * @Author: linqibin
 * @Date: 2024-12-11 15:02:22
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-20 15:41:38
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useEasyplayer, useEzuikit, useXgplayer } from '@/hooks'
import styles from './player.module.less'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSplitScreen } from '@store/splitScreen'
import { withFullScreen } from '@/hoc'
import { Icon } from '@components'
import { Badge } from 'antd'
// import loading from '@/assets/img/gif/loading.gif'

interface IProps {
  id: string
  url: string
  accessToken?: string
  name?: string
  onRefresh?: VoidFunction
  devId?: number
}

const FullScreen = withFullScreen(<Icon name="fullPage" title="全屏" color="#FFFFFF" size={16} />)

export const EzuikitPlayer: React.FC<IProps> = ({ id, url, accessToken, name, onRefresh }) => {
  const { splitWidth, splitHeight } = useSplitScreen()

  const isVideoFull = useRef(false)

  const { player } = useEzuikit({
    id,
    url,
    accessToken,
    width: isVideoFull.current ? innerWidth : splitWidth,
    height: isVideoFull.current ? innerHeight : splitHeight,
  })

  const [el, setEl] = useState<HTMLElement | null>(null)

  const [status, setStatus] = useState('play')
  const [isTalk, setIsTalk] = useState(false)
  const [mute, setMute] = useState(true)
  const talking = useRef(false)
  const sounding = useRef(false)

  const onPlay = () => {
    if (status === 'play') {
      setStatus('pause')
      player.current.pause()
    } else if (status === 'pause') {
      setStatus('play')
      player.current.resume()
    } else if (status === 'stop') {
      setStatus('play')
      player.current.play()
    }
  }

  const onStop = () => {
    setStatus('stop')
    player.current.stop()
  }

  const onVolume = useCallback(() => {
    if (mute) {
      window.ezuikitEmitter.emit('sound', id)
      player.current.openSound()
    } else {
      player.current.closeSound()
    }
    setMute((pre) => !pre)
    sounding.current = !sounding.current
  }, [id, mute, player])

  // const [msg, contextHolder] = message.useMessage()

  const onTalk = useCallback(() => {
    if (isTalk) {
      player.current.stopTalk()
      // window.usingMic = false
      if (!mute) {
        player.current.closeSound()
        setMute(true)
      }
    } else {
      // if (window.usingMic) {
      //   msg.info(`设备【${window.usingMic}】正在使用语音对讲，请先关闭后再尝试打开新的对讲`)
      //   return
      // }
      window.ezuikitEmitter.emit('talk', id)
      player.current.startTalk()
      // window.usingMic = name ?? true
      if (mute) {
        player.current.openSound()
        setMute(false)
      }
    }
    talking.current = !talking.current
    setIsTalk((pre) => !pre)
  }, [id, isTalk, mute, player])

  useEffect(() => {
    setEl(document.getElementById(`${id}-container`))
  }, [id])

  const onClickFull = (v: boolean) => {
    console.log('clickfull...', v)
    isVideoFull.current = !v
  }

  const onFull = (v: boolean) => {
    if (isVideoFull.current) {
      player.current.reSize(screen.width, screen.height)
      player.current.fullScreen()
      setTimeout(() => {
        if (isVideoFull.current && (screen.width !== innerWidth || screen.height !== innerHeight)) {
          player.current.reSize(innerWidth, innerHeight)
        }
      }, 100)
    }
    if (!v) {
      player.current.reSize(splitWidth, splitHeight)
      player.current.cancelFullScreen()
      isVideoFull.current = false
    }
  }

  useEffect(() => {
    if (isVideoFull.current) {
      return
    }
    setTimeout(() => {
      if (player.current) {
        player.current.reSize(splitWidth, splitHeight)
      }
    }, 0)
  }, [splitWidth, splitHeight, player])

  const onResume = () => {
    setStatus('play')
    setIsTalk(false)
    setMute(true)
    onRefresh?.()
  }

  useEffect(() => {
    window.ezuikitEmitter.on('talk', (_id: string) => {
      if (_id !== id && talking.current) {
        player.current.stopTalk()
        setIsTalk(false)
        talking.current = false
        if (sounding.current) {
          player.current.closeSound()
          setMute(true)
        }
      }
    })
    window.ezuikitEmitter.on('sound', (_id: string) => {
      if (_id !== id && sounding.current) {
        player.current.closeSound()
        setMute(true)
        sounding.current = false
      }
    })

    return () => {
      window.ezuikitEmitter.clear('talk')
      window.ezuikitEmitter.clear('sound')
    }
  }, [id, player])

  return (
    <div id={`${id}-container`} className={styles.player_box}>
      <div id={id} className={styles.player} style={{ width: splitWidth, height: splitHeight }} />
      <div className={styles.controls}>
        <div className={styles.name}>
          {!mute && <Badge status="processing" color="#52c41a" text=" " />}
          {name}
        </div>
        <div className={styles.tools}>
          <Icon name="resume" title="刷新" size={16} color="#ffffff" onClick={onResume} />
          {status === 'play' && (
            <Icon name="pause1" title="暂停" size={16} color="#ffffff" onClick={onPlay} />
          )}
          {(status === 'pause' || status === 'stop') && (
            <Icon name="start" title="播放" size={16} color="#ffffff" onClick={onPlay} />
          )}
          <Icon name="stop" title="停止" size={16} color="#ffffff" onClick={onStop} />
          <Icon
            name={!isTalk ? 'talk_close' : 'talk_open'}
            title="语音对讲"
            size={16}
            color="#ffffff"
            onClick={onTalk}
          />
          <Icon
            name={mute ? 'mute2' : 'volume2'}
            title="音量"
            size={16}
            color="#ffffff"
            onClick={onVolume}
            disabled={isTalk}
          />
          {el && <FullScreen el={el} onCheck={onFull} onClick={onClickFull} />}
        </div>
      </div>
      {/* {contextHolder} */}
    </div>
  )
}

export const Easyplayer: React.FC<IProps> = ({ id, url, name, onRefresh, devId }) => {
  const { player, startTalk, stopTalk, init, destroy } = useEasyplayer({
    id,
    url,
    autoplay: true,
  })

  // const { splitWidth, splitHeight } = useSplitScreen()

  const [el, setEl] = useState<HTMLElement | null>(null)

  const [status, setStatus] = useState('play')
  const [isTalk, setIsTalk] = useState(false)
  const [mute, setMute] = useState(true)
  const talking = useRef(false)
  const sounding = useRef(false)

  const isVideoFull = useRef(false)

  const onResume = () => {
    setStatus('play')
    setIsTalk(false)
    setMute(true)
    onRefresh?.()
  }

  const onPlay = () => {
    if (status === 'play') {
      setStatus('pause')
      player.current?.pause()
    } else if (status === 'pause') {
      console.log('play...', url)
      setStatus('play')
      player.current?.resume()
      // player.current?.playForControl()
      // player?.resume()
      // player.current?.play(url, 1)
      // console.log(player.current?.play, player.current?.playForControl)
    } else if (status === 'stop') {
      console.log('init...')
      setStatus('play')
      // player?.reload()
      init()
    }
  }

  const onStop = () => {
    setStatus('stop')
    destroy()
    // player?.pause()
    // player?.destroy()
    setIsTalk(false)
    setMute(true)
  }

  const [talkLoading, setTalkLoading] = useState(false)

  const onTalk = async () => {
    if (!player || !devId) {
      return
    }
    setTalkLoading(true)
    if (isTalk) {
      await stopTalk(devId)
      if (!mute) {
        player.current?.mute()
        player.current?.setVolume(0)
        setMute(true)
      }
    } else {
      window.ezuikitEmitter.emit('talk', id)
      await startTalk(devId)
      if (mute) {
        player.current?.cancelMute()
        player.current?.setVolume(1)
        setMute(false)
      }
    }
    setTalkLoading(false)
    setIsTalk((pre) => !pre)
    talking.current = !talking.current
  }

  const onVolume = () => {
    if (!player) {
      return
    }
    if (mute) {
      window.ezuikitEmitter.emit('sound', id)
      player.current?.cancelMute()
      player.current?.setVolume(1)
    } else {
      player.current?.mute()
      player.current?.setVolume(0)
    }
    setMute((pre) => !pre)
    sounding.current = !sounding.current
  }

  useEffect(() => {
    setEl(document.getElementById(`${id}-container`))
  }, [id])

  const onClickFull = (v: boolean) => {
    console.log('clickfull...', v)
    isVideoFull.current = !v
  }

  const onFull = (v: boolean) => {
    if (isVideoFull.current) {
      player.current?.setFullscreen(true)
    }
    if (!v) {
      player.current?.setFullscreen(false)
      isVideoFull.current = false
    }
  }

  useEffect(() => {
    window.ezuikitEmitter.on('talk', async (_id: string) => {
      if (_id !== id && talking.current) {
        setTalkLoading(true)
        await stopTalk(devId as number)
        if (sounding.current) {
          player.current?.mute()
          player.current?.setVolume(0)
          setMute(true)
          sounding.current = false
        }
        setTalkLoading(false)
        setIsTalk(false)
        talking.current = false
      }
    })
    window.ezuikitEmitter.on('sound', (_id: string) => {
      if (_id !== id && sounding.current) {
        player.current?.mute()
        player.current?.setVolume(0)
        setMute(true)
        sounding.current = false
      }
    })

    return () => {
      window.ezuikitEmitter.clear('talk')
      window.ezuikitEmitter.clear('sound')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devId, id, player])

  return (
    // <div id={id} className={styles.player} style={{ width: splitWidth, height: splitHeight }} />
    <div id={`${id}-container`} className={styles.player_box}>
      <div id={id} className={styles.player} style={{ width: '100%', height: '100%' }} />
      <div className={styles.controls}>
        <div className={styles.name}>
          {/* <Badge status="processing" text={name} /> */}
          {name}
        </div>
        <div className={styles.tools}>
          <Icon name="resume" title="刷新" size={16} color="#ffffff" onClick={onResume} />
          {status === 'play' && (
            <Icon name="pause1" title="暂停" size={16} color="#ffffff" onClick={onPlay} />
          )}
          {(status === 'pause' || status === 'stop') && (
            <Icon name="start" title="播放" size={16} color="#ffffff" onClick={onPlay} />
          )}
          <Icon name="stop" title="停止" size={16} color="#ffffff" onClick={onStop} />
          <Icon
            name={!isTalk ? 'talk_close' : 'talk_open'}
            title="语音对讲"
            size={16}
            color="#ffffff"
            onClick={onTalk}
            disabled={status !== 'play' || talkLoading}
          />
          <Icon
            name={mute ? 'mute2' : 'volume2'}
            title="音量"
            size={16}
            color="#ffffff"
            onClick={onVolume}
            disabled={isTalk || status !== 'play'}
          />
          {el && <FullScreen el={el} onCheck={onFull} onClick={onClickFull} />}
        </div>
      </div>
    </div>
  )
}

export const XgPlayer: React.FC<IProps> = ({ id, url, name, onRefresh }) => {
  const type = useMemo(() => {
    return url?.endsWith('.flv') ? 'flv' : 'hls'
  }, [url])

  const { player, startTalk, stopTalk, init } = useXgplayer({
    id,
    url,
    autoplay: true,
    isLive: true,
    type,
  })

  const { splitWidth, splitHeight } = useSplitScreen()

  const [el, setEl] = useState<HTMLElement | null>(null)

  const [status, setStatus] = useState('play')
  const [isTalk, setIsTalk] = useState(false)
  const [mute, setMute] = useState(true)

  const isVideoFull = useRef(false)

  const onResume = () => {
    setStatus('play')
    setIsTalk(false)
    setMute(true)
    onRefresh?.()
  }

  const onPlay = () => {
    if (status === 'play') {
      setStatus('pause')
      player?.pause()
    } else if (status === 'pause') {
      setStatus('play')
      // player?.resume()
      player?.play()
    } else if (status === 'stop') {
      setStatus('play')
      // player?.reload()
      init()
    }
  }

  const onStop = () => {
    setStatus('stop')
    player?.pause()
    player?.destroy()
    setIsTalk(false)
    setMute(true)
  }

  const onTalk = () => {
    if (!player) {
      return
    }
    if (isTalk) {
      stopTalk()
      if (!mute) {
        player.muted = true
        player.volume = 0
        setMute(true)
      }
    } else {
      startTalk()
      if (mute) {
        player.muted = false
        player.volume = 1
        setMute(false)
      }
    }
    setIsTalk((pre) => !pre)
  }

  const onVolume = () => {
    if (!player) {
      return
    }
    if (mute) {
      player.muted = false
      player.volume = 1
    } else {
      player.muted = true
      player.volume = 0
    }
    setMute((pre) => !pre)
  }

  useEffect(() => {
    setEl(document.getElementById(`${id}-container`))
  }, [id])

  const onClickFull = (v: boolean) => {
    console.log('clickfull...', v)
    isVideoFull.current = !v
  }

  const onFull = (v: boolean) => {
    if (isVideoFull.current) {
      // player.current.reSize(screen.width, screen.height)
      // player.current.fullScreen()
      // setTimeout(() => {
      //   if (isVideoFull.current && (screen.width !== innerWidth || screen.height !== innerHeight)) {
      //     player.current.reSize(innerWidth, innerHeight)
      //   }
      // }, 100)
    }
    if (!v) {
      // player.current.reSize(splitWidth, splitHeight)
      // player.current.cancelFullScreen()
      isVideoFull.current = false
    }
  }

  useEffect(() => {
    if (isVideoFull.current) {
      return
    }
    // setTimeout(() => {
    //   if (player.current) {
    //     player.current.reSize(splitWidth, splitHeight)
    //   }
    // }, 0)
  }, [splitWidth, splitHeight, player])

  return (
    // <div id={id} className={styles.player} style={{ width: splitWidth, height: splitHeight }} />
    <div id={`${id}-container`} className={styles.player_box}>
      <div id={id} className={styles.player} style={{ width: '100%', height: '100%' }} />
      <div className={styles.controls}>
        <div className={styles.name}>{name}</div>
        <div className={styles.tools}>
          <Icon name="resume" title="刷新" size={16} color="#ffffff" onClick={onResume} />
          {status === 'play' && (
            <Icon name="pause1" title="暂停" size={16} color="#ffffff" onClick={onPlay} />
          )}
          {(status === 'pause' || status === 'stop') && (
            <Icon name="start" title="播放" size={16} color="#ffffff" onClick={onPlay} />
          )}
          <Icon name="stop" title="停止" size={16} color="#ffffff" onClick={onStop} />
          <Icon
            name={!isTalk ? 'talk_close' : 'talk_open'}
            title="语音对讲"
            size={16}
            color="#ffffff"
            onClick={onTalk}
            disabled={status !== 'play'}
          />
          <Icon
            name={mute ? 'mute2' : 'volume2'}
            title="音量"
            size={16}
            color="#ffffff"
            onClick={onVolume}
            disabled={isTalk || status !== 'play'}
          />
          {el && <FullScreen el={el} onCheck={onFull} onClick={onClickFull} />}
        </div>
      </div>
    </div>
  )
}
