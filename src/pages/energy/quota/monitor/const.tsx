/*
 * @Author: linqibin
 * @Date: 2024-04-30 10:14:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-29 17:28:30
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import i18n from 'i18next'

const t = (key: string) => {
  return i18n.t(`quota.monitor.${key}`, { ns: 'energy' })
}

export const _columns = [
  {
    key: 'planName',
    title: t('plan_name'),
  },
  {
    key: 'modelName',
    title: t('model_name'),
  },
  {
    key: 'typeName',
    title: t('energy_type'),
  },
  {
    key: 'monitorResult',
    title: t('monitor_rst'),
    ellipsis: true,
  },
  {
    key: 'hourlyDiagnosis',
    title: t('hourly_diagnose'),
  },
]
