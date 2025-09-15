import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'components'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'components',
  })
}
/*
 * @Author: linqibin
 * @Date: 2021-11-30 08:54:05
 * @LastEditors: liuyue
 * @LastEditTime: 2023-01-11 16:14:33
 * @Description: 按钮配置
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export const tableActionsMap = {
  add: t('$新增$'),
  edit: t('$编辑$'),
  delete: t('$删除$'),
  undock: t('$移除$'),
  export: t('$导出$'),
  auth: t('$授权$'),
  unAuth: t('$解除授权$'),
  invoke: t('$启用/禁用$'),
  detail: t('$详情$'),
  test: t('$测试$'),
  exception: t('$查看异常$'),
  handle: t('$处理$'),
  debug: t('$调试$'),
  bind: t('$绑定$'),
  face: t('$人脸授权$'),
  alarm: t('$告警记录$'),
  closeAlarm: t('$消警$'),
  editGroup: t('$编辑分组$'),
  bindStrategy: t('$绑定策略$'),
}
