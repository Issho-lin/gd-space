/*
 * @Author: linqibin
 * @Date: 2022-01-25 10:41:42
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-02 09:53:57
 * @Description: webscoket组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { message } from 'antd'
import { useCallback, useEffect, useRef } from 'react'
// import Cache from '@/utils/cache'
// import { AES } from '@/utils/crypto'

type PropsType = {
  url: string
  onOpen?: (ws: WebSocket) => void
  onMessage?: (data: any) => void
  onClose?: () => void
  onError?: (err: any) => void
}

export function useWebSocket({ url, onOpen, onMessage, onClose, onError }: PropsType) {
  const WS = useRef<WebSocket>()
  const socket = useCallback(() => {
    try {
      if (!window.WebSocket) {
        message.info('您的浏览器不支持 WebSocket!')
        return
      }
      const ws = WS.current ?? new window.WebSocket(url)
      ws.onopen = () => {
        console.log('websocket已连接')
        onOpen?.(ws)
      }
      ws.onmessage = (evt) => {
        const { data } = evt
        onMessage?.(JSON.parse(data))
      }
      ws.onclose = () => {
        console.log('websocket已断开')
        onClose?.()
      }
      ws.onerror = (err) => {
        onError?.(err)
      }
      return ws
    } catch (err) {
      console.log(err)
    }
  }, [onClose, onMessage, onOpen, onError, url])

  useEffect(() => {
    WS.current = socket()
  }, [socket])

  useEffect(() => {
    return () => {
      WS.current?.close()
    }
  }, [])
  return { WS }
}

const WebSocket: React.FC<PropsType> = (props) => {
  useWebSocket(props)
  return null
}

export default WebSocket
