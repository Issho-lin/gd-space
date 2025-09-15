import { generateMapToOptions } from '@/utils/tool'
/**
 * 项目类型表
 */
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'constants'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'constants',
  })
}
export const ProjectTypesMap = new Map([
  [0, t('$新建项目$')],
  [1, t('$扩建项目$')],
  [2, t('$迁建项目$')],
  [3, t('$恢复项目$')],
])

/**
 * 项目类型下拉选择
 */
export const ProjectTypesOpt = generateMapToOptions(ProjectTypesMap)
