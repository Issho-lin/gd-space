/*
 * @Author: kongchao
 * @Date: 2022-03-31 10:42:48
 * @Last Modified by: kongchao
 * @Last Modified time: 2022-03-31 16:06:49
 */
import { DeviceStatusSpan } from '@/components'
import { useColumn, useFilters } from '@/hooks'
import { DeviceStatus } from '@/assets/define/const'
import type { ListType } from '@/api/community/security/device'

//列表
export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'deviceName',
    title: '视频设备名称',
    ellipsis: true,
    width: 160,
  },
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
    width: 210,
  },
  // {
  //   key: 'deviceStatus',
  //   title: '设备状态',
  //   ellipsis: true,
  //   width: 90,
  //   render: (status: number) => <DeviceStatusSpan status={status} />,
  // },
  {
    key: 'spaceName',
    title: '安装位置',
    ellipsis: true,
    width: 120,
    render: (text: string, record: ListType) => {
      const { buildName, houseName } = record
      return (buildName ? `${buildName}-` : '') + (houseName ? `${houseName}-` : '') + (text || '')
    },
  },
  {
    key: 'longitude',
    title: '坐标',
    ellipsis: true,
    width: 170,
    render: (_text: string, record: ListType) => {
      const { longitude, latitude } = record
      const split = longitude && latitude ? ',' : ''
      const lng = longitude || ''
      const lat = latitude || ''
      const lnglat = lng + split + lat
      return lnglat || '--'
    },
  },
  {
    key: 'supplierName',
    title: '厂商',
    ellipsis: true,
    width: 120,
  },
  {
    key: 'devGroupName',
    title: '设备分组',
    ellipsis: true,
    width: 120,
    render: (_text: string) => {
      return _text || '--'
    },
  },
  {
    key: 'publicArea',
    title: '是否公区设备',
    ellipsis: true,
    width: 120,
    render: (_text: number) => {
      return _text === null ? '--' : _text === 0 ? '否' : '是'
    },
  },
  {
    key: 'devSceneName',
    title: '支持场景',
    ellipsis: true,
    width: 210,
    render: (_text: string) => {
      return _text?.replaceAll(',', '/') || '--'
    },
  },
]

//addForm配置
export const buildConfigFormData = (data: { groupOptions?: any[]; nameOptions?: any[] }) => {
  const Fileds = [
    {
      key: 1,
      field: 'SPAN',
      name: 'deviceId',
      label: '设备ID',
      // colSpan: 24,
    },
    // {
    //   key: 2,
    //   field: 'Build',
    //   name: 'deviceName',
    //   label: '设备名称',
    //   // rules: [{ required: true, message: '请输入设备名称' }],
    //   // colSpan: 12,
    // },
    {
      key: 3,
      field: 'Build',
      label: '楼栋',
      name: 'building',
    },
    {
      key: 5,
      field: 'SELECTONE',
      label: '安装位置',
      name: 'spaceName',
      rules: [{ required: true, message: '请输入安装位置' }],
    },
    {
      key: 6,
      field: 'TEXT',
      label: '经纬度',
      name: 'lnglat',
      rules: [{ required: true, message: '请选择经纬度' }],
    },
    {
      key: 7,
      field: 'SELECTTWO',
      label: '设备分组',
      name: 'devGroup',
      options: data.groupOptions,
      // rules: [{ required: true, message: '请选择设备分组' }],
    },
    {
      key: 8,
      field: 'RADIO',
      label: '公区设备',
      name: 'publicArea',
      // rules: [{ required: true, message: '请选择是否公区设备' }],
    },
    {
      key: 9,
      field: 'SELECTTHREE',
      label: '支持场景',
      name: 'devScene',
      options: data.nameOptions,
      // rules: [{ required: true, message: '请选择支持场景' }],
    },
    {
      key: 10,
      field: 'RADIO',
      label: '云台控制',
      name: 'isPtzControl',
      // rules: [{ required: true, message: '请选择是否公区设备' }],
    },
  ]
  return Fileds
}

export const DetailData = [
  {
    key: 'projectName',
    label: '项目名称',
  },
  {
    key: 'deviceName',
    label: '视频设备名称',
  },
  {
    key: 'deviceId',
    label: '设备ID',
  },
  {
    key: 'deviceStatus',
    label: '设备状态',
  },
  {
    key: 'space',
    label: '安装位置',
  },
  {
    key: 'devGroupName',
    label: '设备分组',
  },
  {
    key: 'publicArea',
    label: '是否公区设备',
  },
  {
    key: 'devSceneName',
    label: '支持场景',
  },
  {
    key: 'supplierName',
    label: '厂商',
  },
  {
    key: 'lnglat',
    label: '坐标',
  },
]

export function useColumns(
  onFilter: (v: { value: number }) => void,
  onClick: (actionType: string, record: any) => void,
) {
  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'deviceStatus',
        title: '状态',
        ellipsis: true,
        fixed: 'right',
        width: 110,
        filters: DeviceStatus,
        onFilter,
        render: (text: number) => <DeviceStatusSpan status={text} />,
      },
    ],
  })
  const [columns] = useColumn({
    _columns: filterColumn,
    width: 180,
    fixed: 'right',
    actions: ['edit', 'detail', 'picture'],
    onClick,
  })
  return [columns]
}
