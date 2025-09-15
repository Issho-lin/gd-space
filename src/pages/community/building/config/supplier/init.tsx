/*
 * @Author: linqibin
 * @Date: 2022-04-27 17:14:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:31:17
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form } from '@/components'
import { Checkbox, Col, message, Row } from 'antd'
import { BuildingSupplierTypes } from '@/assets/define/const'
import styles from './init.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { useCallback, useEffect } from 'react'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (v: any) => void
  project?: {
    id: string
    name: string
  }
}

const InitForm: React.FC<PropsType> = ({ visible, onCancel, form, onFinish, project }) => {
  const handleFinish = useCallback(
    (values) => {
      const { types } = values
      if (!types?.length) {
        message.info('请勾选初始化数据类型')
        return
      }
      if (!project?.id) {
        return
      }
      onFinish?.({
        ...values,
        projectId: project.id,
      })
    },
    [onFinish, project?.id],
  )

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      visible={visible}
      width={560}
      onCancel={onCancel}
      title={`初始化-${project?.name}`}
      className={styles['init-modal']}
      onOk={() => form.submit()}
    >
      <Form form={form} onFinish={handleFinish}>
        <Form.Item name="types">
          <Checkbox.Group style={{ width: '100%' }}>
            <Row>
              {BuildingSupplierTypes.map((item) => (
                <Col key={item.value} span={24}>
                  <Checkbox value={item.value}>{item.label}</Checkbox>
                </Col>
              ))}
            </Row>
          </Checkbox.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default InitForm
