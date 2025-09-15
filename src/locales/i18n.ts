/*
 * @Author: linqibin
 * @Date: 2024-04-26 15:26:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-05 09:34:57
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import resources from '@/locales'
import Cache from '@/utils/cache'

console.log(resources)

const lng = Cache.get('language', 'i18n_')

i18n
  .use(initReactI18next)
  .init({ resources, lng: lng ?? 'zh_CN', interpolation: { escapeValue: false } })

console.log('i18n init....')

export default i18n
