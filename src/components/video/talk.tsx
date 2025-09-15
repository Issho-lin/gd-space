/*
 * @Author: linqibin
 * @Date: 2025-01-13 15:58:41
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-12 11:45:44
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@components'
import { message } from 'antd'
import { useState } from 'react'
import loading from '@/assets/img/gif/loading.gif'

const TalkSwitch: React.FC<{
  onTalk?: (isTalk: boolean) => void
  onVolume?: (volume: number) => void
  size?: number
  gap?: number
  talkLoading?: boolean
}> = ({ onTalk, onVolume, size = 20, gap = 24, talkLoading }) => {
  const [isTalk, setIsTalk] = useState(false)
  const [mute, setMute] = useState(true)

  const [msg, contextHolder] = message.useMessage()

  const onOpenTalk = () => {
    onTalk?.(isTalk)
    if (!isTalk && mute) {
      if (window.usingMic) {
        msg.info('当前有其他设备正在使用语音对讲，请关闭后再试')
        return
      }
      onVolume?.(1)
      setMute(false)
      window.usingMic = true
    } else if (isTalk && !mute) {
      onVolume?.(0)
      setMute(true)
      window.usingMic = false
    }
    setIsTalk((pre) => !pre)
  }
  const onMute = () => {
    if (isTalk) {
      return
    }
    onVolume?.(+mute)
    setMute((pre) => !pre)
  }
  return (
    <>
      {talkLoading && <img src={loading} alt="" width={12} />}
      <Icon
        name={!isTalk ? 'talk_close' : 'talk_open'}
        title="语音对讲"
        size={size}
        color="#ffffff"
        onClick={onOpenTalk}
        style={{ marginLeft: gap }}
        disabled={talkLoading}
      />
      <Icon
        name={mute ? 'mute2' : 'volume2'}
        title="音量"
        size={size}
        color="#ffffff"
        onClick={onMute}
        style={{ marginLeft: gap }}
        disabled={isTalk}
      />
      {contextHolder}
    </>
  )
}

export default TalkSwitch
