import { Form, Modal } from '@/components'
import React, { useCallback } from 'react'
import styles from './index.module.less'
import { Input } from 'antd'

const EditModel: React.FC<{
  visible: boolean
  onCancel: () => void
  editData: any
  onEditFinsin: (v: any) => void
  form: any
  confirmLoading?: boolean
}> = ({ visible, onCancel, editData, onEditFinsin, form, confirmLoading }) => {
  const onFinish = useCallback(() => {
    console.log(editData)
    const values = form.getFieldsValue()
    onEditFinsin({
      ...values,
      id: editData.id,
    })
  }, [editData, form, onEditFinsin])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      onOk={() => {
        form.submit()
      }}
      title="编辑"
      width={480}
      confirmLoading={confirmLoading}
    >
      <div className={styles.MaterielStatic} style={{ display: 'block' }}>
        <div className={styles.item}>物料名称：{editData?.materialName}</div>
        <div className={styles.item}>物料编码：{editData?.materialCode}</div>
      </div>

      {visible && (
        <Form
          form={form}
          width={420}
          onFinish={onFinish}
          layout={{ labelCol: { span: 6 }, wrapperCol: { span: 24 } }}
          layoutMode={'vertical'}
          style={{ margin: 'auto' }}
        >
          <Form.Item label="销售单价" name="salesUnitPrice" rules={[{ required: false }]}>
            <Input placeholder="请输入销售单价" maxLength={20} addonAfter="元" />
          </Form.Item>
          <Form.Item label="库位" name="storeLocation" rules={[{ required: false }]}>
            <Input placeholder="请输入库位" maxLength={20} />
          </Form.Item>
          <Form.Item label="阀值下限" name="lowerThresholdLimit" rules={[{ required: false }]}>
            <Input placeholder="请输入阀值下限" maxLength={8} showCount />
          </Form.Item>
          <Form.Item label="阀值上限" name="upperThresholdLimit" rules={[{ required: false }]}>
            <Input placeholder="请输入阀值上限" maxLength={8} showCount />
          </Form.Item>
        </Form>
      )}
    </Modal>
  )
}

export default EditModel
