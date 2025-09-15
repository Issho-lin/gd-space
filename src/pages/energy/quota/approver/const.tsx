/*
 * @Author: liuyue
 * @Date: 2023-06-13 09:57:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-16 17:49:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Switch } from 'antd'
import i18n from 'i18next'

const t = (key: string) => {
  return i18n.t(`quota.approver.${key}`, { ns: 'energy' })
}

export function defaultColumns(onUpChange: (record: any, checked: boolean) => void) {
  const _columns = [
    {
      key: 'approvalName',
      title: t('flow_name'),
      ellipsis: true,
    },
    {
      key: 'enableStatus',
      title: t('status'),
      ellipsis: true,
      render: (is: number, record: any) => {
        return <Switch checked={!!is} onChange={() => onUpChange(record, !is)} autoFocus={true} />
      },
    },
    {
      key: 'handlingName',
      title: t('approver'),
      ellipsis: true,
      render: (text: number, record: any) => {
        return text || record?.approverRoles
          ? (text ? text + ' ;  ' : '') + (record?.approverRoles || '')
          : '--'
      },
    },
  ]
  return _columns
}
