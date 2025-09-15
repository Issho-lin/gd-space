import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'constants'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'constants',
  })
}
export const deviceStatus = new Map([
  [0, t('$未激活$')],
  [1, t('$在线$')],
  [2, t('$离线$')],
])
