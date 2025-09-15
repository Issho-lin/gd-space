/*
 * @Author: linqibin
 * @Date: 2022-01-05 09:04:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-17 14:31:59
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DeviceStatusSpan, TdWithCopy } from '@/components'
import type { ListType } from '@/api/open/deviceManage'
import { useFilters } from '@/hooks'
import { deviceStatus } from '@/constans/open'
import i18n from 'i18next'
import type { i18nKeys } from '@/locales/i18next'
type i18nKey = i18nKeys<'open'>
const t = (key: i18nKey) => {
  return i18n.t(key, {
    ns: 'open',
  })
}
export const filtersOptions = [
  {
    value: 0,
    label: t('$未激活$'),
  },
  {
    value: 1,
    label: t('$在线$'),
  },
  {
    value: 2,
    label: t('$离线$'),
  },
]
export function useColumns(onFilter: (v: { value: number }) => void, status: any) {
  const [filterColumn] = useFilters({
    _columns: [
      {
        key: 'deviceId',
        title: t('$设备ID$'),
        ellipsis: true,
        width: 140,
      },
      {
        key: 'deviceName',
        title: t('$设备名称$'),
        ellipsis: true,
        width: 140,
      },
      {
        key: 'deviceCode',
        title: t('$IoT设备ID$'),
        ellipsis: true,
        width: 140,
      },
      {
        key: 'productCode',
        title: t('$产品编码$'),
        ellipsis: true,
        width: 110,
      },
      {
        key: 'productName',
        title: t('$设备所属产品$'),
        ellipsis: true,
        width: 110,
      },
      {
        key: 'categoryName',
        title: t('$产品大类/小类$'),
        ellipsis: true,
        width: 120,
        render: (_text: string, record: ListType) => {
          return record.categoryName + '/' + record.subCategoryName
        },
      },
      {
        key: 'typeName',
        title: t('$设备类型$'),
        ellipsis: true,
        width: 110,
      },
      {
        key: 'projectName',
        title: t('$所属项目$'),
        ellipsis: true,
        width: 110,
      },
      {
        key: 'deviceStatus',
        title: t('$状态$'),
        ellipsis: true,
        width: 110,
        filters: filtersOptions,
        onFilter: onFilter,
        filteredValue: status,
        filterMultiple: false,
        render: (text: number) => <DeviceStatusSpan status={text} />,
      },
      {
        key: 'lastOnlineTime',
        title: t('$最后在线时间$'),
        ellipsis: true,
        width: 120,
      },
    ],
  })
  return filterColumn
}
export const deviceInfoFormData = [
  {
    key: 8,
    field: 'TEXT',
    name: 'projectName',
    label: t('$所属项目$'),
  },
  {
    key: 3,
    field: 'TEXT',
    name: 'areaName',
    label: t('$所属区域$'),
  },
  {
    key: 4,
    field: 'SELECT',
    name: 'areaCode',
    label: t('$所属区域$'),
    props: {
      allowClear: true,
    },
  },
  {
    key: 17,
    field: 'TEXT',
    name: 'categoryAndSubCategoryName',
    label: t('$产品大类/小类$'),
  },
  {
    key: 9,
    field: 'TEXT',
    name: 'productName',
    label: t('$所属产品$'),
  },
  {
    key: 5,
    field: 'TEXT',
    name: 'typeName',
    label: t('$设备类型$'),
  },
  {
    key: 6,
    field: 'SELECT',
    name: 'typeCode',
    label: t('$设备类型$'),
  },
  {
    key: 10,
    field: 'TEXT',
    name: 'buildingName',
    label: t('$所属楼栋$'),
  },
  {
    key: 11,
    field: 'TEXT',
    name: 'floorName',
    label: t('$所属楼层$'),
  },
  {
    key: 13,
    field: 'SELECT',
    name: 'buildingId',
    label: t('$所属楼栋$'),
    props: {
      allowClear: true,
    },
  },
  {
    key: 14,
    field: 'SELECT',
    name: 'floorId',
    label: t('$所属楼层$'),
    props: {
      allowClear: true,
    },
  },
  {
    key: 1,
    field: 'TEXT',
    name: 'deviceName',
    label: t('$设备名称$'),
  },
  {
    key: 2,
    field: 'TEXT',
    name: 'deviceId',
    label: t('$设备ID$'),
    // labelCol: 4,
    // wrapperCol: 20
  },
  // {
  //   key: 3,
  //   field: 'TEXT',
  //   name: 'deviceMac',
  //   label: '设备MAC',
  // },
  {
    key: 15,
    field: 'TEXT',
    name: 'deviceCode',
    label: t('$IoT设备ID$'),
  },
  {
    key: 98,
    field: 'TEXT',
    name: 'meterMethodName',
    label: t('$抄表方式$'),
  },
  {
    key: 99,
    field: 'SELECT',
    name: 'meterMethod',
    label: t('$抄表方式$'),
    props: {
      allowClear: false,
    },
  },
  {
    key: 12,
    field: 'TEXT',
    name: 'position',
    label: t('$设备位置$'),
  },
  {
    key: 7,
    field: 'TEXT',
    name: 'point3d',
    label: t('$3D点位位置$'),
  },
  {
    key: 16,
    field: 'TEXT',
    name: 'gnote',
    label: t('$经纬度$'),
    props: {
      placeholder: t('$在下方地图选取经纬度$'),
      readOnly: true,
    },
  },
  // {
  //   key: 4,
  //   field: 'TEXT',
  //   name: 'deviceIp',
  //   label: '设备IP',
  //   // labelCol: 4,
  //   // wrapperCol: 20
  // },
  // {
  //   key: 5,
  //   field: 'TEXT',
  //   name: 'deviceSn',
  //   label: '设备SN',
  // },
  // {
  //   key: 6,
  //   field: 'TEXT',
  //   name: 'subnetMask',
  //   label: '子网掩码',
  //   // labelCol: 4,
  //   // wrapperCol: 20
  // },
  // {
  //   key: 7,
  //   field: 'TEXT',
  //   name: 'dnsServer',
  //   label: 'DNS服务',
  //   // labelCol: 6,
  //   // wrapperCol: 18
  // },
]

export const requestLogColumns = [
  {
    key: 'direction',
    title: t('$消息方向$'),
    dataIndex: 'direction',
    width: 120,
  },
  {
    key: 'logTime',
    title: t('$时间$'),
    dataIndex: 'logTime',
    width: 180,
  },
  {
    key: 'logMsg',
    title: t('$内容$'),
    dataIndex: 'logMsg',
    ellipsis: {
      showTitle: false,
    },
    render: (text: string) => {
      return <TdWithCopy padding={32}>{text}</TdWithCopy>
    },
  },
]
export const deviceBindColumns = [
  {
    key: 'deviceName',
    title: t('$设备名称$'),
  },
  {
    key: 'deviceCode',
    title: t('$设备编码$'),
  },
  {
    key: 'subCategoryName',
    title: t('$所属产品$'),
  },
  {
    key: 'typeName',
    title: t('$设备类型$'),
  },
  {
    key: 'deviceStatus',
    title: t('$设备状态$'),
    render: (v: number) => deviceStatus.get(v),
  },
]

export const METER_READING_METHOD_OPTIONS = [
  { value: 1, label: t('$自动$') },
  { value: 2, label: t('$手动$') },
]
