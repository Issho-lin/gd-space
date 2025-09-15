import { SubDevStatus } from '@/components'

export const devColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceMac',
    title: 'MAC地址',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备ID',
    ellipsis: true,
  },
  {
    key: 'productName',
    title: '产品名称',
    ellipsis: true,
  },
  {
    key: 'projectName',
    title: '所属项目',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '在线情况',
    render: (status: number) => <SubDevStatus status={status} />,
  },
]

export const productColumns = [
  {
    key: 'productName',
    title: '产品名称',
  },
  {
    key: 'productCode',
    title: '产品编号',
  },
]

export const NotifyTerminal = [
  { value: 1, label: '智慧空间操作系统' },
  { value: 2, label: 'IOC大屏' },
]

export const NotifyMethod = [
  { value: 1, label: '默认' },
  { value: 2, label: '自定义' },
]

export const DisplayMethod = [
  { value: 1, label: '弹窗' },
  { value: 2, label: '弹屏' },
]

export const buildTreeData: any = (data: any[], level = 1, isLast = false) => {
  return data?.map((item, index) => {
    return {
      ...item,
      children:
        buildTreeData(item.children, level + 1, index === data.length - 1 && level !== 1) || null,
      isLeaf: !item.children?.length,
      level,
      className: isLast ? `last-group-${level} level-${level}` : `level-${level}`,
    }
  })
}

export const DateCycleOpt = [
  { value: 1, label: '每天' },
  { value: 2, label: '每周' },
  { value: 3, label: '指定日期' },
]

export const WeekdaysOpt = [
  { value: 1, label: '周一' },
  { value: 2, label: '周二' },
  { value: 3, label: '周三' },
  { value: 4, label: '周四' },
  { value: 5, label: '周五' },
  { value: 6, label: '周六' },
  { value: 7, label: '周日' },
]

export const Weekdays = WeekdaysOpt.map((item) => item.label)

export const OrderColumns = [
  {
    key: 'workOrderTempName',
    title: '工单模板',
  },
  {
    key: 'workOrderDescription',
    title: '工单内容',
    ellipsis: true,
  },
  {
    key: '3',
    title: '推送规则',
    render: (_: any, record: any) => {
      return `延迟${record.ruleTimeHour ?? 0}小时${record.ruleTimeMin ?? 0}分钟推送`
    },
  },
]

export const MsgColumns = [
  {
    key: 'schemeName',
    title: '通知方案名称',
  },
  {
    key: 'ruleName',
    title: '通知规则名称',
  },
  {
    key: '3',
    title: '通知规则',
    render: (_: any, record: any) => {
      return `延迟${record.ruleTimeHour ?? 0}小时${record.ruleTimeMin ?? 0}分钟推送`
    },
  },
  {
    key: 'notifyMethod',
    title: '通知方式',
    render: (v: number) => {
      return NotifyMethod.find((item) => item.value === v)?.label
    },
  },
  {
    key: 'notifyTerminal',
    title: '通知终端',
    render: (v: string) => {
      return v
        .split(',')
        ?.map((item) => {
          return NotifyTerminal.find((o) => o.value === +item)?.label ?? ''
        })
        .join(',')
    },
  },
  {
    key: 'notifyDescription',
    title: '通知消息',
    ellipsis: true,
  },
  {
    key: 'pushLevelName',
    title: '推送层级',
    ellipsis: true,
  },
  {
    key: 'displayMethod',
    title: '显示方式',
    render: (v: number) => {
      return DisplayMethod.find((item) => item.value === v)?.label
    },
  },
  // {
  //   key: 8,
  //   title: '通知对象',
  // },
]

export const ReservePlanColumns = [
  { key: 'libName', title: '预案库', ellipsis: true },
  { key: 'reserveName', title: '预案', ellipsis: true },
]
