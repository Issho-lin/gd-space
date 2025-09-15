/*
 * @Author: linqibin
 * @Date: 2023-06-14 16:14:15
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-14 16:37:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Cron, Modal } from '@/components'
import type { ICronRef } from '@/components/cron'
import { useRef } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (value: { triggerTime: string }) => void
}

const CronSelect: React.FC<IP> = ({ visible, onCancel, onSubmit }) => {
  const cronRef = useRef<ICronRef>({})

  const onOk = () => {
    const cron = cronRef.current?.generate?.()
    console.log(cron)
    onSubmit?.({ triggerTime: cron ?? '' })
  }
  return (
    <Modal open={visible} onCancel={onCancel} width={680} title="cron表达式选择" onOk={onOk}>
      <Cron defaultTab="minute" ref={cronRef} />
    </Modal>
  )
}
export default CronSelect
