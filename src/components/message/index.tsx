/*
 * @Author: linqibin
 * @Date: 2022-01-04 15:56:23
 * @LastEditors: linqibin
 * @LastEditTime: 2022-10-21 16:06:10
 * @Description: antd-message
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { message } from 'antd'
import './index.module.less'
export default class Message {
  public static success(content: string, duration?: number, onClose?: () => void) {
    return message.success({
      content,
      duration,
      onClose,
      className: 'custom-message',
    })
  }
  public static info(content: string, duration?: number, onClose?: () => void) {
    return message.info({
      content,
      duration,
      onClose,
      className: 'custom-message',
    })
  }
  public static warning(content: string, duration?: number, onClose?: () => void) {
    return message.warning({
      content,
      duration,
      onClose,
      className: 'custom-message',
    })
  }
  public static error(content: string, duration?: number, onClose?: () => void) {
    return message.error({
      content,
      duration,
      onClose,
      className: 'custom-message',
    })
  }
}
