/*
 * @Author: linqibin
 * @Date: 2024-03-08 16:55:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 15:05:21
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Modal, Select, Table } from '@components'
import { useApi, useColumn } from '@hooks'
import type { FormInstance } from 'antd'
import { Input, Row, Space } from 'antd'
import BindModel from './bind'
import { useEffect, useState } from 'react'
import type { ResMonitorList } from '@/api/building/model'

interface IProps {
  visible: boolean
  onCancel?: () => void
  confirmLoading?: boolean
  onFinish?: (data: any) => void
  form?: FormInstance
  projectId?: number
  childId?: number
  isEdit?: boolean
  productCode?: string
}

const ModelList: React.FC<{
  value?: ResMonitorList[]
  onChange?: (v: ResMonitorList[]) => void
  productCode?: string
}> = ({ value, onChange, productCode }) => {
  const onDelete = (_t: string, record: ResMonitorList) => {
    onChange?.(value?.filter((item) => item.dataItemCode !== record.dataItemCode) ?? [])
  }

  const [columns] = useColumn({
    _columns: [
      { key: 'dataItemName', title: '物模型名称' },
      { key: 'unit', title: '单位' },
    ],
    admin: true,
    actions: ['delete'],
    fixed: 'right',
    width: 100,
    onClick: onDelete,
  })

  const [visible, setVisible] = useState(false)

  const onAdd = () => {
    setVisible(true)
  }

  return (
    <>
      <Table columns={columns} dataSource={value ?? []} pagination={false} scrollY={300} />
      <Row justify="space-between" align="middle" style={{ marginTop: 10 }}>
        <Button icon="add" className="sub-primary-button-dashed" onClick={onAdd}>
          关联物模型
        </Button>
        <div>
          共 <i className="primary-text">{value?.length ?? 0}</i> 个物模型
        </div>
      </Row>
      <BindModel
        visible={visible}
        onOk={onChange}
        value={value}
        onCancel={() => setVisible(false)}
        code={productCode}
      />
    </>
  )
}

const CreateForm: React.FC<IProps> = ({
  visible,
  onCancel,
  projectId,
  form,
  isEdit,
  onFinish,
  childId,
  productCode,
}) => {
  const {
    ThingModel: { useThingModelApi },
  } = useApi('Buildings')
  const { getMainGroupList, mainGroupList } = useThingModelApi()

  useEffect(() => {
    if (!visible || !projectId) return
    getMainGroupList({ projectId })
  }, [getMainGroupList, projectId, visible])

  const [typeIn, setTypeIn] = useState(1)

  const onSubmit = (data: any) => {
    if (!isEdit && typeIn === 1) {
      const groupName = mainGroupList.find((item) => item.value === data.id)?.label
      onFinish?.({ ...data, groupName })
    } else {
      onFinish?.(data)
    }
  }

  useEffect(() => {
    if (!visible) {
      form?.resetFields()
    }
  }, [form, visible])

  const onChangeTypeIn = () => {
    setTypeIn((pre) => +!pre)
  }

  return (
    <Modal
      open={visible}
      title={isEdit ? '编辑' : '新增'}
      onOk={() => form?.submit()}
      onCancel={onCancel}
      width={820}
      centered
    >
      <Form
        form={form}
        onFinish={onSubmit}
        layout={{ labelCol: { span: 5 }, wrapperCol: { span: 16 } }}
      >
        {!isEdit ? (
          <Form.Item label="一级分类名称">
            <Space>
              {typeIn === 1 ? (
                <Form.Item
                  noStyle
                  name="id"
                  rules={[{ required: true, message: '请选择一级分类' }]}
                >
                  <Select
                    options={mainGroupList}
                    placeholder="请选择一级分类名称"
                    style={{ width: 430 }}
                  />
                </Form.Item>
              ) : (
                <Form.Item
                  noStyle
                  name="groupName"
                  rules={[{ required: true, message: '请输入一级分类' }]}
                >
                  <Input
                    placeholder="请输入一级分类名称"
                    style={{ width: 430 }}
                    autoComplete="off"
                  />
                </Form.Item>
              )}
              <a onClick={onChangeTypeIn}>{typeIn === 1 ? '自定义输入' : '选择分类'}</a>
            </Space>
          </Form.Item>
        ) : (
          <Form.Item
            label="一级分类名称"
            name="groupName"
            rules={[{ required: true, message: '请输入一级分类' }]}
          >
            <Input placeholder="请输入一级分类名称" autoComplete="off" />
          </Form.Item>
        )}
        <Form.Item label="二级分类名称" name="childName">
          <Input
            autoComplete="off"
            placeholder="请输入二级分类名称"
            disabled={isEdit && !childId}
          />
        </Form.Item>
        <Form.Item
          label="物模型列表"
          name="relatedList"
          rules={[{ required: true, message: '请选择物模型列表' }]}
        >
          <ModelList productCode={productCode} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateForm
