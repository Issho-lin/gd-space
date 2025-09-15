import { ColorBlock } from '@/components/colorpicker'

export const _columns = [
  {
    key: 'classesName',
    title: '班次名称',
  },
  {
    key: 'classesAlias',
    title: '班次别名',
  },
  {
    key: 'classesTimeSlot',
    title: '班次时间段',
  },
  {
    key: 'workClockInTime',
    title: '上班有效打卡时间',
  },
  {
    key: 'closingClockInTime',
    title: '下班有效打卡时间',
  },
  {
    key: 'classesColour',
    title: '班次颜色',
    render: (color: string) => {
      return <ColorBlock color={color} />
    },
  },
  {
    key: 'classesFontColor',
    title: '班次字体颜色',
    render: (color: string) => {
      return <ColorBlock color={color} />
    },
  },
]
