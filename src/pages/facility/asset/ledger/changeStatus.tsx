/*
 * @Author: linqibin
 * @Date: 2023-06-13 08:55:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-29 08:46:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { DatePicker, Input } from 'antd'
import dayjs from 'dayjs'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  assetStatusList?: OptionsType[]
  form: FormInstance
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}

const ChangeStatus: React.FC<IP> = ({ visible, onCancel, assetStatusList, form, onFinish, confirmLoading }) => {
  const {
    AssetStatus: { useAssetStatusList },
  } = useApi('Facility')
  const { fetchStatusConfig, assetStatusConfig, setAssetStatusConfig } = useAssetStatusList()

  const onChangeStatus = (v: number) => {
    fetchStatusConfig({ assetStatusId: v })
  }

  const handleFinish = (values: any) => {
    const assetStatusName = assetStatusList?.find(
      (item) => item.value === values.assetStatusId,
    )?.label
    onFinish?.({
      assetStatusId: values.assetStatusId,
      assetStatusName,
      stopUseDate: values.stopUseDate ? dayjs(values.stopUseDate).format('YYYY-MM-DD') : undefined,
      extendRemark: values.extendRemark,
    })
  }

  useEffect(() => {
    if (visible) {
      const assetStatusId = form.getFieldValue('assetStatusId')
      if (assetStatusId) {
        fetchStatusConfig({ assetStatusId })
      }
    } else {
      setAssetStatusConfig([])
      form.resetFields()
    }
  }, [fetchStatusConfig, form, setAssetStatusConfig, visible])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title="变更状态"
      width={580}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
        onFinish={handleFinish}
      >
        <Form.Item name="deviceName" label="资产设备名称">
          <Input disabled />
        </Form.Item>
        <Form.Item name="deviceNumber" label="资产设备编码">
          <Input disabled />
        </Form.Item>
        <Form.Item name="oldAssetStatusId" label="原状态">
          <Select options={assetStatusList} disabled showArrow={false} />
        </Form.Item>
        <Form.Item name="assetStatusId" label="目标状态" rules={[{ required: true }]}>
          <Select options={assetStatusList} onChange={onChangeStatus} />
        </Form.Item>
        {assetStatusConfig
          .filter((item) => item.enableStatus === 1)
          .sort((a, b) => {
            if (a.fieldType === 'ENDTIME') return -1
            if (b.fieldType === 'ENDTIME') return 1
            return 0
          })
          .map((item) => (
            <Form.Item
              key={item.id}
              name={item.fieldType === 'ENDTIME' ? 'stopUseDate' : 'extendRemark'}
              label={item.fieldType === 'ENDTIME' ? '停用截止日期' : '备注'}
              rules={[{ required: item.isRequired === 1 }]}
            >
              {item.fieldType === 'ENDTIME' ? (
                <DatePicker
                  style={{ width: '100%' }}
                  disabledDate={(current) => current && current < dayjs().endOf('day')}
                />
              ) : (
                <Input.TextArea rows={4} maxLength={200} />
              )}
            </Form.Item>
          ))}
      </Form>
    </Modal>
  )
}
export default ChangeStatus
