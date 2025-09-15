/*
 * @Author: liuyue
 * @Date:  2024-11-28 14:38:36
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-16 16:57:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Modal } from '@components'
import { Form, Radio } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import MenuModel from './menu'
import LinkModel from './link'

const ReleaseModel: React.FC<{
  onCancel: () => void
  visible: boolean
  id?: any
}> = ({ onCancel, visible, id }) => {
  const [type, setType] = useState('menu')

  const [showMenu, setMenuShow] = useState(false)
  const [menuForm] = Form.useForm()

  const [showLink, setShowLink] = useState(false)

  const onMenuCancel = useCallback(() => {
    setMenuShow(false)
    menuForm.resetFields()
  }, [menuForm])

  const onFinish = useCallback(() => {
    onMenuCancel()
    setShowLink(false)
    onCancel()
  }, [onCancel, onMenuCancel])

  const onOk = useCallback(() => {
    if (type === 'menu') {
      setMenuShow(true)
    } else {
      setShowLink(true)
    }
  }, [type])

  useEffect(() => {
    if (visible) {
      setType('menu')
    }
  }, [visible])

  return (
    <Modal open={visible} onOk={onOk} onCancel={onCancel} title={'发布选项'} width={600} centered>
      <div style={{ textAlign: 'center', width: '100%' }}>
        <Radio.Group value={type} onChange={({ target: { value } }) => setType(value)}>
          <Radio value={'menu'}>发布到菜单</Radio>
          <Radio value={'link'}>发布到链接</Radio>
        </Radio.Group>
      </div>

      <MenuModel
        form={menuForm}
        visible={showMenu}
        onCancel={onMenuCancel}
        onFinish={onFinish}
        id={id}
        onOk={() => {
          menuForm.submit()
        }}
      />

      <LinkModel visible={showLink} onCancel={() => setShowLink(false)} onOk={onFinish} id={id} />
    </Modal>
  )
}

export default ReleaseModel
