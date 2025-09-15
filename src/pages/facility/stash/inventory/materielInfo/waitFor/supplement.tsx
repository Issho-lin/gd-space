/*
 * @Author: linqibin
 * @Date: 2023-07-31 16:19:11
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-21 14:32:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Icon, Modal } from '@/components'
import { Checkbox, Row } from 'antd'
import { useEffect, useState } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (isNotifyApplicant: number) => void
  isBatch: boolean
  total: number
  inStorage?: boolean
  onInStore?: () => void
  confirmLoading?: boolean
}

const Supplement: React.FC<IP> = ({
  visible,
  onCancel,
  onOk,
  isBatch,
  total,
  inStorage,
  onInStore,
  confirmLoading
}) => {
  const [isNotifyApplicant, setIsNotifyApplicant] = useState<number>(1)
  useEffect(() => {
    if (!visible) {
      setIsNotifyApplicant(1)
    }
  }, [visible])

  return (
    <Modal
      title="补料"
      forceRender={false}
      open={visible}
      onCancel={onCancel}
      styles={{ body: { padding: 40 } }}
      footer={
        <>
          {inStorage && (
            <Button style={{ marginLeft: 0 }} onClick={onInStore}>
              同步入库
            </Button>
          )}
          <Button type="primary" loading={confirmLoading} onClick={() => onOk?.(isNotifyApplicant)}>
            确认
          </Button>
          <Button onClick={onCancel}>取消</Button>
        </>
      }
    >
      <Row align="middle">
        <Icon name="alarms" color="#fbb735" size={16} />
        <span style={{ marginLeft: 10 }}>
          {isBatch ? `已选物料：${total}条，` : ''}是否确认变更待料状态为已补料？
        </span>
      </Row>
      <Row style={{ marginTop: 20, marginLeft: 20 }}>
        <Checkbox
          checked={!isNotifyApplicant}
          onChange={(e) => setIsNotifyApplicant(e.target.checked ? 0 : 1)}
        >
          同时通知申请人
        </Checkbox>
      </Row>
    </Modal>
  )
}
export default Supplement
