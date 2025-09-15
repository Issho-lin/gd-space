/*
 * @Author: linqibin
 * @Date: 2024-08-27 10:34:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-27 10:42:35
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import 'i18next'
import type resources from '@/locales'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'zh_CN'
    resources: (typeof resources)['zh_CN']
  }
}

export type i18nKeys<T> = keyof (typeof resources)['zh_CN'][T]
