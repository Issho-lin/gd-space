/*
 * @Author: linqibin
 * @Date: 2024-12-13 14:18:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 14:19:27
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon } from '@components'
import { useState } from 'react'

const MuteSwitch: React.FC<{
  onVolume?: (volume: number) => void
  size?: number
}> = ({ onVolume, size = 20 }) => {
  const [mute, setMute] = useState(true)
  const onMute = () => {
    onVolume?.(+mute)
    setMute((pre) => !pre)
  }
  return (
    <Icon
      name={mute ? 'mute2' : 'volume2'}
      title="音量"
      size={size}
      color="#ffffff"
      onClick={onMute}
    />
  )
}

export default MuteSwitch
