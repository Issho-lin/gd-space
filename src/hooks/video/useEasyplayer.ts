import { useCallback, useEffect, useRef } from 'react'
import { startTalkApi, stopTalkApi } from '@/api/community/security/video'
import { message } from 'antd'

interface IConfig {
  useMSE?: boolean // 是否使用 MSE（Media Source Extensions）
  useSIMD?: boolean // 是否使用 SIMD（Single Instruction, Multiple Data）
  useWCS?: boolean // 是否使用 WCS（Web Codecs）
  hasAudio?: boolean // 视频是否包含音频
  showBandwidth?: boolean // 是否显示带宽信息
  id: string
  url?: string
  autoplay?: boolean
}

export type PlayerType = {
  play: () => Promise<void>
  pause: () => Promise<void>
  resume: () => void
  mute: () => void
  cancelMute: () => void
  /** v: number [0, 1] */
  setVolume: (v: number) => void
  getVolume: () => number
  audioResume: () => void
  close: () => Promise<void>
  setFullscreen: (v: boolean) => void
  destroy: () => void
  playback: (url: string) => Promise<void>
  playbackPause: () => Promise<void>
  playbackResume: () => Promise<void>
  resize: () => void
  setRotate: (v: number) => void
  isPlaying: () => boolean
  isLoading: () => boolean
  isPaused: () => boolean
  isMute: () => boolean
  isPlaybackPause: () => boolean
  isFullscreen: () => void
  startTalk: (wsUrl: string) => Promise<void>
  stopTalk: () => Promise<void>
  getCurrentTime: () => number
  getDurationTime: () => number
  on: (event: string, fn: (e: any) => void) => void
}

const useEasyPlayer = ({ id, url, autoplay, ...config }: IConfig) => {
  // 创建一个播放器引用，用于存储播放器实例
  const playerRef = useRef<PlayerType | null>(null)

  // 销毁播放器的函数
  const destroy = () => {
    if (playerRef.current) {
      playerRef.current.pause()
      playerRef.current.destroy()
      playerRef.current = null
    }
  }

  const init = useCallback(() => {
    const container = document.getElementById(id)
    if (!container) return
    if (!url) {
      destroy()
      return
    }

    if (!playerRef.current) {
      try {
        // 初始化 EasyPlayerPro
        // @ts-ignore
        const easyplayer = new window.EasyPlayerPro({
          container, // 播放器容器
          decoder: '/easyplayerJs/decoder-pro.js', // 解码器路径
          videoBuffer: 0.2, // 视频缓冲时间
          isResize: false, // 是否允许调整大小
          text: '', // 默认文本
          loadingText: '加载中', // 加载时的文本
          useMSE: config.useMSE || true, // 使用 MSE
          useSIMD: config.useSIMD || false, // 使用 SIMD
          useWCS: config.useWCS || false, // 使用 WCS
          hasAudio: config.hasAudio || true, // 是否有音频
          showBandwidth: config.showBandwidth || false, // 显示带宽信息
          showPerformance: config.showBandwidth || false, // 显示性能信息
          operateBtns: {
            fullscreen: true, // 全屏按钮
            screenshot: false, // 截图按钮
            play: false, // 播放/暂停按钮
            audio: true, // 音频控制按钮
            record: false, // 录制按钮
            quality: false, // 画质选择按钮
            performance: false, // 性能信息按钮
            decode: false, //控制解码方式切换按钮
          },
          // watermarkConfig: {
          //   // 水印配置
          //   text: {
          //     content: '',
          //   },
          //   right: 10,
          //   top: 10,
          // },
          playbackForwardMaxRateDecodeIFrame: 1, // 播放前进最大速率解码 I 帧
          isWebrtcForOthers: true, // 是否为其他用户使用 WebRTC
          demuxUseWorker: true, // 是否使用 Worker 进行解复用
          supportHls265: true, // 是否支持 HLS 265
        })

        if (autoplay) {
          easyplayer.play(url)
        }

        // 全屏事件监听
        easyplayer.on('fullscreen', (flag: any) => {
          console.log('is fullscreen', flag)
        })

        // 播放速率改变事件监听
        easyplayer.on('playbackPreRateChange', (rate: any) => {
          easyplayer.forward(rate)
        })

        // 播放进度事件监听
        easyplayer.on('playbackSeek', (data: { ts: any }) => {
          easyplayer.setPlaybackStartTime(data.ts)
        })

        // 数据加载完成事件监听
        easyplayer.on('loadeddata', () => {
          // 确保视频数据加载完成后再调用 play()
          // easyplayer.play(url).catch(console.error)
        })

        easyplayer.on('volumechange', (v) => {
          console.log('volumechange', v)
        })

        // 保存播放器实例
        playerRef.current = easyplayer
      } catch (error) {
        console.error('Failed to initialize EasyPlayerPro', error)
      }
    }
  }, [
    autoplay,
    config.hasAudio,
    config.showBandwidth,
    config.useMSE,
    config.useSIMD,
    config.useWCS,
    id,
    url,
  ])

  // useEffect 用于在组件挂载和更新时执行副作用
  useEffect(() => {
    init()
  }, [init])

  useEffect(() => {
    return () => {
      destroy()
    }
  }, [])

  // 截图
  const snapshot = useCallback(() => {
    const video = document.querySelector(`#${id} video`) as HTMLVideoElement
    if (!video) {
      return
    }
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight)
    const data = canvas.toDataURL('image/png')
    return data
  }, [id])

  const broadcastRtc = useRef<any>()

  const startTalk = useCallback(async (devId: number) => {
    const res = await startTalkApi({ devId })
    console.log(res)
    if (res.code === 200) {
      let rtcUrl = res.data.rtcUrl
      if (document.location.protocol.includes('https')) {
        rtcUrl = res.data.rtcsUrl
      }
      const zlmsdpUrl = `${rtcUrl}&sign=${res.data.token}`
      // @ts-ignore
      broadcastRtc.current = new ZLMRTCClient.Endpoint({
        debug: true, // 是否打印日志
        zlmsdpUrl, //流地址
        simulecast: false,
        useCamera: false,
        audioEnable: true,
        videoEnable: false,
        recvOnly: false,
      })
      // @ts-ignore
      broadcastRtc.current.on(ZLMRTCClient.Events.WEBRTC_NOT_SUPPORT, (e) => {
        // 获取到了本地流
        console.error('不支持webrtc', e)
        message.error('不支持webrtc, 无法进行语音喊话')
        // this.broadcastStatus = -1
      })
      // @ts-ignore
      broadcastRtc.current.on(ZLMRTCClient.Events.WEBRTC_ICE_CANDIDATE_ERROR, () => {
        // ICE 协商出错
        console.error('ICE 协商出错')
        message.error('ICE 协商出错')
        // this.broadcastStatus = -1
      })
      // @ts-ignore
      broadcastRtc.current.on(ZLMRTCClient.Events.WEBRTC_OFFER_ANWSER_EXCHANGE_FAILED, (e) => {
        // offer anwser 交换失败
        console.error('offer anwser 交换失败', e)
        message.error('offer anwser 交换失败' + e)
        // this.broadcastStatus = -1;
      })
      // @ts-ignore
      broadcastRtc.current.on(ZLMRTCClient.Events.WEBRTC_ON_CONNECTION_STATE_CHANGE, (e) => {
        // offer anwser 交换失败
        console.log('状态改变', e)
        if (e === 'connecting') {
          // this.broadcastStatus = 0;
        } else if (e === 'connected') {
          // this.broadcastStatus = 1;
        } else if (e === 'disconnected') {
          // this.broadcastStatus = -1;
        }
      })
      // @ts-ignore
      broadcastRtc.current.on(ZLMRTCClient.Events.CAPTURE_STREAM_FAILED, (e) => {
        // offer anwser 交换失败
        console.log('捕获流失败', e)
        message.error('捕获流失败')
        // this.broadcastStatus = -1;
      })
    }
  }, [])

  const stopTalk = useCallback(async (devId: number) => {
    broadcastRtc.current?.close()
    await stopTalkApi({ devId })
    playerRef.current?.pause().then(() => {
      playerRef.current?.resume()
    })
  }, [])

  return {
    player: playerRef,
    snapshot,
    startTalk,
    stopTalk,
    init,
    destroy,
  }
}

export default useEasyPlayer
