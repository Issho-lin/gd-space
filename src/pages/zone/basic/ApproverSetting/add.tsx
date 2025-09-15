/*
 * @Author: liuyue
 * @Date: 2024-11-04 14:49:56
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-18 11:30:25
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Modal } from '@components'
import { useApi } from '@hooks'
import { Form, Select } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import PersonSelect from '../../components/PersonSelect'
import type { CheckedList } from '../../components/PersonSelect/modal'
const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  id?: any
  confirmLoading?: boolean
  isView?: boolean
}> = ({ onFinish, form, onOk, onCancel, showModal, id, confirmLoading, isView }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const [projectId, setProjectId] = useState()
  const [personList, setPersonList] = useState<CheckedList[]>([])

  useEffect(() => {
    if (!!showModal && !!id) {
      setProjectId(form.getFieldValue('projectId'))
      setPersonList(form.getFieldValue('approves'))
    }
  }, [form, id, showModal])

  const onAddFinish = useCallback(
    (values) => {
      onFinish({
        id,
        ...values,
        approves: JSON.stringify(
          personList?.map((item) => {
            return {
              userId: item.id,
              userName: item.name,
              type: item.type,
            }
          }),
        ),
      })
    },
    [id, onFinish, personList],
  )

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={isView ? '审批人详情' : id ? '审批人设置' : '新增审批人设置'}
      width={760}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        labelCol={{
          span: 5,
        }}
        wrapperCol={{
          span: 16,
        }}
        onFinish={onAddFinish}
        style={{ margin: 'auto' }}
        disabled={!!isView}
      >
        <Form.Item
          name={['projectId']}
          label={'所属项目'}
          rules={[{ required: true, message: '请选择所属项目' }]}
          colon={false}
        >
          <Select
            options={projectOptions}
            placeholder="请选择所属项目"
            disabled={!!id}
            onChange={(v) => {
              setProjectId(v)
              form.setFieldsValue({
                projectId: v,
                approves: [],
              })
              setPersonList([])
            }}
          />
        </Form.Item>
        {projectId && (
          <Form.Item
            name={['approves']}
            label={'审批人'}
            rules={[{ required: true, message: '请选择审批人' }]}
            colon={false}
          >
            <PersonSelect
              projectId={projectId}
              placeholder={'设置'}
              value={personList}
              onChange={(value) => setPersonList(value)}
              isView={isView}
            />
          </Form.Item>
        )}
      </Form>
    </Modal>
  )
}

export default AddModel
