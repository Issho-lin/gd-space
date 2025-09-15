import { generateMapToOptions } from '@/utils/tool'
import dayjs from 'dayjs'

export const SMS_PROVIDER_MAP = new Map([
  ['aliyun', '阿里短信'],
  ['jiguang', '极光推送'],
])

export const SMS_PROVIDER_OPTIONS = generateMapToOptions(SMS_PROVIDER_MAP)

export const SMS_TEMPLATE_TYPE_MAP = new Map([
  [0, '短信验证码'],
  [1, '通知短信'],
  [2, '推广短信'],
  [3, '国际/港澳台短信'],
  [7, '数字短信'],
])

export const SMS_AUDIT_STATUS_MAP = new Map([
  ['AUDIT_STATE_INIT', '审核中'],
  ['AUDIT_STATE_PASS', '审核通过'],
  ['AUDIT_STATE_NOT_PASS', '审核未通过'],
])

export const operatorColumns = [
  {
    key: 'name',
    title: '名称',
  },
  {
    key: 'type',
    title: '类型',
    render: (v: string) => SMS_PROVIDER_MAP.get(v) ?? '--',
  },
  {
    key: 'smsCode',
    title: '区号',
  },
  {
    key: 'remark',
    title: '描述',
  },
]

export const templateColumns = [
  {
    key: 'providerType',
    title: '运营商',
    render: (v: string) => SMS_PROVIDER_MAP.get(v) ?? '--',
  },
  {
    key: 'templateCode',
    title: '模板编号',
  },
  {
    key: 'templateName',
    title: '模板名称',
    ellipsis: true,
  },
  {
    key: 'templateType',
    title: '模板类型',
    render: (v: number) => SMS_TEMPLATE_TYPE_MAP.get(v) ?? '--',
  },
  {
    key: 'auditStatus',
    title: '审批状态',
    render: (v: string) => SMS_AUDIT_STATUS_MAP.get(v) ?? '--',
  },
  {
    key: 'templateContent',
    title: '模板内容',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '模板创建时间',
    render: (v: number) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'reason',
    title: '审批备注',
    ellipsis: true,
  },
]
