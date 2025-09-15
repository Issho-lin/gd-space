/*
 * @Author: linqibin
 * @Date: 2022-01-06 11:10:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-29 16:53:20
 * @Description: antd-modal-confirm
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal } from 'antd'
// import { Icon } from '@/components'
import './confirm.module.less'
import type { ModalFuncProps } from 'antd'

const confirm = (props: ModalFuncProps) => {
  return Modal.confirm({
    className: 'confirm-modal',
    // width: 460,
    // icon: <Icon name="confirm2" color="#F9A314" size={61} />,
    closable: true,
    centered: true,
    ...props,
  })
}

export default confirm
