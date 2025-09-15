import { SubDevStatus } from '@components'

export const devColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    render: (text: number) => <SubDevStatus status={text} />,
  },
]
export const initCodes = new Set(['LSKLSJ', 'SSKLSJ', 'JCKKLSJ'])
