/*
 * @Author: linqibin
 * @Date: 2024-06-28 09:17:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-09 14:50:14
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import type { FormInstance } from 'antd'
import type { IRef } from './device-select'
import DeviceSelect from './device-select'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}
const CreateBindForm: React.FC<IP> = ({ visible, onCancel, form, onFinish, confirmLoading }) => {
  const { t } = useTranslation('open')
  const graph = useRef<IRef>({})
  useEffect(() => {
    if (visible) {
      graph.current.fetchCheckedDeviceList?.()
    }
  }, [visible])
  return (
    <Modal
      title={t('$选择设备$')}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
      width={1020}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout={{
          labelCol: {
            span: 0,
          },
          wrapperCol: {
            span: 24,
          },
        }}
      >
        <Form.Item name="bindId">
          <DeviceSelect ref={graph} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateBindForm
