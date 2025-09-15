export const tableColumns = [
  {
    key: 'taskCode',
    title: '任务编码',
    ellipsis: true,
  },
  {
    key: 'checkObjectName',
    title: '核查对象',
    ellipsis: true,
  },
  {
    key: 'targetName',
    title: '指标名称',
    ellipsis: true,
  },
  {
    key: 'checkProfessionCategoryName',
    title: '专业类别',
    ellipsis: true,
  },
  {
    key: 'planName',
    title: '所属计划',
    ellipsis: true,
  },
  {
    key: 'targetScore',
    title: '指标分值',
    ellipsis: true,
  },
  {
    key: 'checkUserName',
    title: '核查人',
    ellipsis: true,
  },
  {
    key: 'taskStartEndDate',
    title: '任务起止时间',
    ellipsis: true,
  },
  {
    key: 'rectificationFollowUpName',
    title: '整改跟进人',
    ellipsis: true,
  },
  {
    key: 'rectificationEndTime',
    title: '整改截止时间',
    ellipsis: true,
  },
]
export const taskStatusOptions = [
  {
    value: 0,
    label: '未开始',
  },
  {
    value: 1,
    label: '待办',
  },
  {
    value: 2,
    label: '整改中',
  },
  {
    value: 3,
    label: '完成待审核',
  },
  {
    value: 4,
    label: '延期待审核',
  },
  {
    value: 5,
    label: '关闭待审核',
  },
  {
    value: 6,
    label: '已关闭',
  },
  {
    value: 7,
    label: '已完成',
  },
]
export const tabs = [
  {
    key: '1',
    label: '总部核查',
  },
  {
    key: '2',
    label: '项目核查',
  },
]
export const QUALITY_CHECK_CHECKRANGE_MAP = new Map([
  [1, '总部'],
  [2, '项目'],
])
export const closeOptions = [
  {
    value: 0,
    label: '休假原因',
  },
  {
    value: 1,
    label: '其他原因',
  },
]
export const WORK_LEVEL_MAP = new Map([
  [1, '紧急'],
  [2, '重要'],
  [3, '一般'],
  [4, '低优先级'],
])
export const WORK_LEVEL_OPTIONS = [...WORK_LEVEL_MAP].map((item) => ({
  label: item[1],
  value: item[0],
}))
