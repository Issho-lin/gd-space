/*
 * @Author: linqibin
 * @Date: 2023-02-21 17:01:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 11:10:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, Modal, AudioPlayer as Audio } from '@/components'
import './audio.less'

interface IP {
  visible: boolean
  source: string
  onCancel?: () => void
}

const AudioPlayer: React.FC<IP> = ({ source, visible, onCancel }) => {
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      footer={null}
      wrapClassName="integration-audio-player"
      width={570}
      centered
      closeIcon={<Icon name="close" color="#ffffff" />}
    >
      <Audio src={source} visible={visible} autoplay />
    </Modal>
  )
}
export default AudioPlayer
