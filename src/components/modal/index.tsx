/*
 * @Author: linqibin
 * @Date: 2022-01-04 08:52:41
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-05 11:01:58
 * @Description: antd-modal
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useEffect, useMemo, useState } from 'react'
import { Modal } from 'antd'
import throttle from 'lodash/throttle'
import confirm from './confirm'
import cx from 'classnames'
import { useResize } from '@/hooks'
import Dragm from '../dragm'
import './index.less'
import type { ModalProps } from 'antd'
// import useStyle from '@/models/useStyle'

export class ModalDrag extends React.Component<{
  title: React.ReactNode
  modalDom: HTMLElement | null
  visible?: boolean
  id?: number
}> {
  // minY = '0'
  updateTransform = (ts: string) => {
    if (!this.props.modalDom) {
      return
    }
    this.props.modalDom.style.transform = ts
  }
  render() {
    const { title, visible, id } = this.props
    if (!visible) {
      return <>{title}</>
    }
    return (
      <Dragm updateTransform={this.updateTransform}>
        <div id={`title-${id}`} style={{ height: '100%' }}>
          {title}
        </div>
      </Dragm>
    )
  }
}

const $Modal: React.FC<ModalProps> & {
  confirm: typeof confirm
  useModal: typeof Modal.useModal
} = ({
  maskClosable = false,
  forceRender = true,
  onOk,
  wrapClassName,
  children,
  visible,
  open,
  title,
  confirmLoading,
  ...rest
}) => {
  const show = useMemo(() => {
    if (open !== undefined) {
      return open
    }
    return visible
  }, [open, visible])

  const [size] = useResize()
  // const { buildstyle } = useStyle()

  const onConfirm = useMemo(() => {
    return throttle(
      (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
        onOk?.(e as any)
      },
      2000,
      {
        trailing: false,
      },
    )
  }, [onOk])

  const id = useMemo(() => {
    return new Date().getTime()
  }, [])

  // 为了解决一个傻逼的需求，用了一个傻逼的方法
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(!!show)
  }, [show])

  const wrap = useMemo(() => {
    if (mounted) {
      // 打开弹窗再次获取dom
      return document.querySelector(`.modal-${id} .ant-modal`) as HTMLElement
    }
    return document.querySelector(`.modal-${id} .ant-modal`) as HTMLElement
  }, [id, mounted])

  const dragTitle = useMemo(() => {
    return <ModalDrag id={id} title={title} visible={show} modalDom={wrap} />
  }, [id, title, show, wrap])

  useEffect(() => {
    if (!show) {
      if (!wrap) {
        return
      }
      const dom = wrap.querySelector('.ant-modal-body')
      dom?.scrollTo(0, 0)
      setTimeout(() => {
        wrap.style.transform = 'unset'
      }, 1000)
    }
  }, [show, wrap])

  return (
    <Modal
      forceRender={forceRender}
      maskClosable={maskClosable}
      onOk={onConfirm}
      centered={size <= 1600}
      wrapClassName={cx(wrapClassName, 'gemdale-modal', `modal-${id}`, {
        // darker: buildstyle === 'darker',
      })}
      open={show}
      title={dragTitle}
      {...rest}
      confirmLoading={confirmLoading}
    >
      {children}
    </Modal>
  )
}

$Modal.confirm = confirm
$Modal.useModal = Modal.useModal

export default $Modal
