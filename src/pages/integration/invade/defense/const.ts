export const DEFENCE_STATUS_MAP = new Map([
  [0, '未知'],
  [1, '在线'],
  [2, '离线'],
  [3, '报警'],
  [4, '未准备'],
])

export const DEP_REM_STATUS_MAP = new Map([
  [0, '未知状态'],
  [1, '外出布防'],
  [2, '在家布防'],
  [3, '撤防状态'],
  [4, '布防延时'],
])

export const _columns = [
  {
    key: 'projectName',
    title: '所属项目',
  },
  {
    key: 'deviceTypeName',
    title: '设备类型',
  },
  {
    key: 'deviceId',
    title: '设备ID',
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'defenceNumber',
    title: '防区编号',
  },
  {
    key: 'defenceTypeName',
    title: '防区类型',
  },
  {
    key: 'defenceName',
    title: '防区名称',
  },
  {
    key: 'defenceStatus',
    title: '防区状态',
    render: (v: number) => DEFENCE_STATUS_MAP.get(v),
  },
  {
    key: 'depRemStatus',
    title: '布撤防状态',
    render: (v: number) => DEP_REM_STATUS_MAP.get(v),
  },
]
