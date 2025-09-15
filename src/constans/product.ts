/*
 * @Author: liuyue
 * @Date: 2023-05-17 18:52:05
 * @LastEditors: liuyue
 * @LastEditTime: 2023-05-23 15:12:48
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

/**
 * 物模型节点类型
 */
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'constants'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'constants',
  })
}
export enum ProductNodeType {
  /** 直连设备 */
  DIRECT = 'DIRECT',
  /** GATEWAY */
  GATEWAY = 'GATEWAY',
  /** SUBDEVICE */
  SUBDEVICE = 'SUBDEVICE',
}
/**
 * 物模型发布状态表
 */
export const ProductNodeTypeMap = new Map([
  [ProductNodeType.DIRECT, t('$直连设备$')],
  [ProductNodeType.GATEWAY, t('$网关设备$')],
  [ProductNodeType.SUBDEVICE, t('$网关子设备$')],
])

/**
 * 物模型节点类型下拉选择
 */
export const ProductNodeTypeOpt = generateMapToOptions(ProductNodeTypeMap)

/**
 * 物模型发布状态
 */
export enum ProductStatus {
  /** 未发布 */
  UNPUB = 'UNPUB',
  /** 已发布 */
  PUB = 'PUB',
}
/**
 * 物模型发布状态表
 */
export const ProductStatusMap = new Map([
  [ProductStatus.UNPUB, t('$未发布$')],
  [ProductStatus.PUB, t('$已发布$')],
])
/**
 * 物模型发布状态下拉选择
 */
export const ProductStatusOpt = generateMapToOptions(ProductStatusMap)
