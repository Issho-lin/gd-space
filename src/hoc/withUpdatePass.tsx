/*
 * @Author: linqibin
 * @Date: 2021-12-22 17:09:19
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-23 19:29:38
 * @Description: 修改密码
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { cloneElement, useCallback, useMemo, useState } from 'react'
import { Form, Modal } from '@/components'
import md5 from 'md5'
import { useApi } from '@/hooks'
import type { UpdatePassParams } from '@/api/user'

const withUpdatePass = (node: React.ReactElement) => (props: JSX.IntrinsicAttributes) => {
  const { useDispatchUpdatePassApi } = useApi('User')
  const { dispatchUpdatePass } = useDispatchUpdatePassApi()

  const [showModal, setShowModal] = useState(false)

  const [form] = Form.useForm()

  const formData = useMemo(() => {
    return [
      {
        key: '1',
        field: 'INPUT.PASSWORD',
        name: 'oldPass',
        label: '原始密码',
        rules: [{ required: true }],
        props: {
          autoComplete: 'new-password',
        },
      },
      {
        key: '2',
        field: 'INPUT.PASSWORD',
        name: 'newPass',
        label: '新密码',
        rules: [
          { required: true, message: '' },
          {
            // @ts-ignore
            validator: (_rules: any, value: any) => {
              const oldPass = form.getFieldValue('oldPass')
              if (!value) {
                return Promise.reject(new Error('请输入新密码'))
              } else if (value.length < 6) {
                return Promise.reject(new Error('密码长度不小于6位'))
              } else if (value === oldPass) {
                return Promise.reject(new Error('新密码不能与原始密码相同'))
              }
              return Promise.resolve()
            },
          },
        ],
      },
      {
        key: '3',
        field: 'INPUT.PASSWORD',
        name: 'confirmPass',
        label: '确认密码',
        rules: [
          { required: true, message: '' },
          {
            // @ts-ignore
            validator: (_rules: any, value: any) => {
              const newPass = form.getFieldValue('newPass')
              if (!value) {
                return Promise.reject(new Error('请输入确认密码'))
              } else if (value !== newPass) {
                return Promise.reject(new Error('两次密码输入不一致'))
              }
              return Promise.resolve()
            },
          },
        ],
      },
    ]
  }, [form])

  const onFinish = useCallback(
    (values: UpdatePassParams) => {
      const params = Object.entries(values).reduce((param, item) => {
        const [key, value] = item
        param[key] = md5(value).toUpperCase()
        return param
      }, {})
      dispatchUpdatePass(params as UpdatePassParams, () => {
        setShowModal(false)
      })
    },
    [dispatchUpdatePass],
  )

  const onClick = useCallback(() => {
    form.resetFields()
    setShowModal(true)
  }, [form])

  return (
    <>
      {cloneElement(node, { ...props, onClick })}
      <Modal
        visible={showModal}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
        title="修改密码"
      >
        <Form
          form={form}
          data={formData}
          width={400}
          style={{ margin: 'auto' }}
          onFinish={onFinish}
        />
      </Modal>
    </>
  )
}
export default withUpdatePass
