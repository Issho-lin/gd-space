/*
 * @Author: liuyue
 * @Date:  2024-11-28 14:38:36
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-16 16:59:35
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { handleCopyValue } from '@/utils/copy'
import { Button, Modal } from '@components'
import { message } from 'antd'
import { useCallback, useContext, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ModeContext } from '..'

const LinkModel: React.FC<{
  onCancel: () => void
  visible: boolean
  onOk: () => void
  id?: any
}> = ({ onCancel, visible, id, onOk }) => {
  // 项目id
  const { projectId } = useContext(ModeContext)

  const host = window.location.port
    ? `${window.location.hostname}:${window.location.port}`
    : window.location.hostname

  const href = useMemo(() => {
    return (
      `${window.location.protocol}//${host}` +
      `/zutai/preview?deviceId=${id}&projectId=${projectId}`
    )
  }, [host, id, projectId])

  //复制功能
  const onCopyValue = useCallback(() => {
    handleCopyValue(href)
      .then(() => {
        onOk()
        message.success('复制成功')
      })
      .catch(() => {
        message.success('复制失败，请手动复制')
      })
  }, [href, onOk])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={'链接发布'}
      width={600}
      centered
      footer={
        <Button.Group>
          <Button onClick={onCancel}>取消</Button>
          <Button type="primary" onClick={onCopyValue}>
            复制
          </Button>
        </Button.Group>
      }
    >
      <Link style={{ color: '#2f73e6' }} to={''}>
        {href}
      </Link>
    </Modal>
  )
}

export default LinkModel
