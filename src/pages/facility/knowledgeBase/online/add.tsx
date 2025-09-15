/*
 * @Author: linqibin
 * @Date: 2023-08-09 14:15:15
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 11:18:51
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'
import { useEffect } from 'react'
import UploadFile from './upload'
import styles from './add.module.less'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  id?: number
  onFinish?: (value: any) => void
  confirmLoading?: boolean
}

const AddOnlineKnowledgeBase: React.FC<IP> = ({ visible, onCancel, form, id, onFinish, confirmLoading }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={id ? '编辑' : '新增'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        style={{ padding: '0 30px' }}
        onFinish={onFinish}
        className={styles.form}
      >
        {!id && (
          <>
            <Form.Item label="所属分类" name="catagoryName">
              <Input disabled />
            </Form.Item>
            <Form.Item
              className="upload-file-item"
              label={
                <span>
                  文件上传
                  <i className={styles['help-desc']}>
                    支持格式：docx、pptx、xlsxs、doc、ppt、xls、pdf、jpg、png、mp4、avi、mov，大小不超过10M（视频不超过100MB）
                  </i>
                </span>
              }
              name="file"
              required
            >
              <UploadFile />
            </Form.Item>
          </>
        )}

        <Form.Item label="备注" name="remark">
          <Input.TextArea style={{ width: '100%' }} rows={4} maxLength={200} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddOnlineKnowledgeBase
