import { generateMapToOptions } from '@/utils/tool'
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'constants'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'constants',
  })
}
export const MetricMap = new Map([
  [0, t('$消费度量$')],
  [1, t('$统一度量$')],
])
export const MetricOpt = generateMapToOptions(MetricMap)
export const calculationMethodMap = new Map([
  ['addition', t('$累加$')],
  ['subtraction', t('$减除$')],
])
export const calculationMethodOpt = generateMapToOptions(calculationMethodMap)
export const initFieldMap = new Map([
  [0, t('$初始化$')],
  [1, t('$扩展$')],
])
export const initFieldOpt = generateMapToOptions(initFieldMap)
export const fieldMap = new Map([
  [0, t('$文本$')],
  [1, t('$数字$')],
  [2, t('$附件$')],
  [3, t('$日期$')],
  [4, t('$单选$')],
  [5, t('$多选$')],
  [6, t('$空间$')],
])
export const fieldOpt = generateMapToOptions(fieldMap)
export const energyMap = new Map([
  [1, t('$电$')],
  [2, t('$水$')],
  [3, t('$冷量$')],
  [4, t('$碳排放$')],
  [5, t('$标碳$')],
])
export const energyType = generateMapToOptions(energyMap)
export const operatingMap = new Map([
  [0, t('$创建模板$')],
  [1, t('$编辑模板$')],
  [2, t('$复制模板$')],
  [3, t('$发布模板$')],
  [4, t('$删除模板$')],
  [5, t('$将模板移入草稿箱$')],
])
export const operatingOpt = generateMapToOptions(energyMap)
