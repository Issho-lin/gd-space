/*
 * @Author: linqibin
 * @Date: 2022-09-26 16:15:13
 * @LastEditors: linqibin
 * @LastEditTime: 2022-09-26 17:01:05
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Button, Form, Modal } from '@/components'
import { CopyToClipboard } from 'react-copy-to-clipboard'
import { shareForm } from './const'
import type { FormInstanceType } from '@/components/form/type'
import { message } from 'antd'

const ShareLinkModal: React.FC<{
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
}> = ({ visible, onCancel, form }) => {
  return (
    <Modal
      title="生成链接"
      open={visible}
      onCancel={onCancel}
      footer={
        <CopyToClipboard
          text={form.getFieldValue('link')}
          onCopy={() => {
            message.success('已复制至粘贴板')
          }}
        >
          <Button type="primary" style={{ margin: 'auto' }}>
            复制链接
          </Button>
        </CopyToClipboard>
      }
    >
      <Form form={form} data={shareForm} />
    </Modal>
  )
}
export default ShareLinkModal
