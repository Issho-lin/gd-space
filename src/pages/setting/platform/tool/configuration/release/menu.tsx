/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-16 16:43:37
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import type { menuPublishParams } from '@/api/setting/platform/tool'
import { Modal } from '@components'
import { useApi } from '@hooks'
import { Form, Input, Select } from 'antd'
import { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ModeContext } from '..'

const MenuModel: React.FC<{
  onFinish: () => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  visible: boolean
  id?: any
  confirmLoading?: boolean
}> = ({ onFinish, form, onOk, onCancel, visible, id, confirmLoading }) => {
  // 项目id
  const { projectId } = useContext(ModeContext)

  const { useRecordAPi } = useApi('Tool')
  const { fetchClientMenuList, clientMenu, dispatchMenuPublishList } = useRecordAPi()

  const [clientType, setClientType] = useState()

  useEffect(() => {
    if (!clientType) return
    fetchClientMenuList({ menuClient: clientType })
  }, [clientType, fetchClientMenuList])

  const onMenuFinish = useCallback(
    (values: menuPublishParams) => {
      const host = window.location.port
        ? `${window.location.hostname}:${window.location.port}`
        : window.location.hostname

      dispatchMenuPublishList(
        {
          ...values,
          recordId: id,
          previewPath:
            `${window.location.protocol}//${host}` +
            `/zutai/preview?deviceId=${id}&projectId=${projectId}`,
        },
        () => {
          onCancel?.()
          onFinish?.()
        },
      )
    },
    [dispatchMenuPublishList, id, onCancel, onFinish, projectId],
  )

  return (
    <Modal
      open={visible}
      onOk={onOk}
      onCancel={onCancel}
      title={'菜单发布'}
      width={600}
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
        onFinish={onMenuFinish}
        style={{ margin: 'auto' }}
      >
        <Form.Item
          name={['menuName']}
          label={'菜单名称'}
          rules={[{ required: true, message: '请输入菜单名称' }]}
          colon={false}
        >
          <Input placeholder="请输入菜单名称" maxLength={50} showCount />
        </Form.Item>

        <Form.Item
          name={['clientType']}
          label={'所属应用'}
          rules={[{ required: true, message: '请选择所属应用' }]}
          colon={false}
        >
          <Select
            options={[
              {
                label: 'web',
                value: '1',
              },
              {
                label: 'app',
                value: '2',
              },
              {
                label: '小程序',
                value: '3',
              },
            ]}
            placeholder="请选择所属应用"
            allowClear
            value={clientType}
            onChange={(v) => {
              setClientType(v)
              form.resetFields(['parentMenuId'])
            }}
          />
        </Form.Item>

        <Form.Item
          label="父级菜单"
          name="parentMenuId"
          rules={[{ required: true, message: '请选择父级菜单' }]}
        >
          <Select options={clientMenu} placeholder="请选择父级菜单" allowClear />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default MenuModel
