/*
 * @Author: linqibin
 * @Date: 2021-11-30 09:51:46
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-29 09:11:17
 * @Description: 系统常量
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
// 控件码表
export const ButtonSource = [
  {
    label: '新增',
    value: 'add',
  },
  {
    label: '编辑',
    value: 'edit',
  },
  {
    label: '删除',
    value: 'delete',
  },
  {
    label: '保存',
    value: 'save',
  },
  {
    label: '取消',
    value: 'abrogate',
  },
  {
    label: '详情',
    value: 'detail',
  },
  {
    label: '导入',
    value: 'import',
  },
  {
    label: '导出',
    value: 'export',
  },
  {
    label: '初始化',
    value: 'init',
  },
  {
    label: '上传',
    value: 'upload',
  },
  {
    label: '下载',
    value: 'download',
  },
  {
    label: '控制',
    value: 'control',
  },
  {
    label: '授权',
    value: 'auth',
  },
  {
    label: '启用/禁用',
    value: 'invoke',
  },
  {
    label: '解除授权',
    value: 'unAuth',
  },
  {
    label: '测试',
    value: 'test',
  },
  {
    label: '一键测试',
    value: 'batchTest',
  },
  {
    label: '查看异常',
    value: 'exception',
  },
  {
    label: '处理',
    value: 'handle',
  },
  {
    label: '调试',
    value: 'debug',
  },
  {
    label: '报修',
    value: 'repairs',
  },
  {
    label: '绑定',
    value: 'bind',
  },
  {
    label: '人脸/刷卡授权',
    value: 'face',
  },
  {
    label: '历史视频',
    value: 'history',
  },
  {
    label: '抓图',
    value: 'snapshot',
  },
  {
    label: '移除',
    value: 'undock',
  },
  {
    label: '月卡发卡',
    value: 'cardIssue',
  },
  {
    label: '延期',
    value: 'postpone',
  },

  // {
  //   label: '退费',
  //   value: 'refund',
  // },
  {
    label: '执行任务',
    value: 'patrol',
  },
  {
    label: '注销',
    value: 'cancel',
  },
  {
    label: '稽核',
    value: 'audit',
  },
  {
    label: '复核',
    value: 'review',
  },
  {
    label: '审批',
    value: 'approve',
  },
  {
    label: '批量审批',
    value: 'batchApprove',
  },

  {
    label: '查看',
    value: 'overview',
  },
  {
    label: '实时画面',
    value: 'picture',
  },
  {
    label: '变更状态',
    value: 'change',
  },
  {
    label: '二维码',
    value: 'qrcode',
  },
  {
    label: '编辑分组',
    value: 'editGroup',
  },
  {
    label: '绑定策略',
    value: 'bindStrategy',
  },

  {
    label: '临停缴费',
    value: 'pay',
  },
  {
    label: '同步',
    value: 'sync',
  },
  {
    label: '清分',
    value: 'clearing',
  },
  {
    label: '显示/隐藏',
    value: 'hide',
  },
  {
    label: '收藏',
    value: 'collect',
  },
  {
    label: '一键巡检',
    value: 'inspection',
  },
  {
    label: '查看报告',
    value: 'report',
  },
  {
    label: '密码',
    value: 'password',
  },
  {
    label: '用料记录',
    value: 'usegeRecord',
  },
  {
    label: '开门记录',
    value: 'openRecord',
  },
  {
    label: '生成链接',
    value: 'share',
  },
  {
    label: '预警记录',
    value: 'warning',
  },
  {
    label: '一键开/关',
    value: 'batchSwitch',
  },
  {
    label: '开/关',
    value: 'switch',
  },
  {
    label: '告警记录',
    value: 'alarm',
  },
  {
    label: '发布',
    value: 'release',
  },
  {
    label: '播放',
    value: 'play',
  },
  {
    label: '批量播放',
    value: 'batchPlay',
  },
  {
    label: '停止',
    value: 'pause',
  },
  {
    label: '音量',
    value: 'volume',
  },
  {
    label: '消警',
    value: 'closeAlarm',
  },
  {
    label: '复制',
    value: 'copy',
  },
  {
    label: '物模型',
    value: 'model',
  },
  {
    label: '批量处理',
    value: 'batchHandle',
  },
  {
    label: '转发工单',
    value: 'forwardWork',
  },
  {
    label: '消息通知',
    value: 'message',
  },
  {
    label: '设备执行',
    value: 'deviceHandle',
  },
  {
    label: '转工单',
    value: 'forwardToWork',
  },

  {
    label: '分配岗位',
    value: 'post',
  },
  {
    label: '表单配置',
    value: 'formConfig',
  },
  {
    label: '管理用户',
    value: 'manageUser',
  },
  {
    label: '配置',
    value: 'config',
  },
  {
    label: '流程配置',
    value: 'processConfig',
  },
  {
    label: '启动',
    value: 'start',
  },
  {
    label: '盘点',
    value: 'check',
  },
  {
    label: '关联/取消关联',
    value: 'relevance',
  },
  {
    label: '查看锁定数量',
    value: 'lockNum',
  },
  {
    label: '呆滞期',
    value: 'dormancy',
  },
  {
    label: '类型管理',
    value: 'typeManage',
  },
  {
    label: '消息配置',
    value: 'messageConfig',
  },
  {
    label: '催还',
    value: 'wmgp',
  },
  {
    label: '已归还',
    value: 'returned',
  },
  {
    label: '批量催还',
    value: 'batchWmgp',
  },
  {
    label: '补料',
    value: 'supplement',
  },
  {
    label: '改期',
    value: 'changeDate',
  },
  {
    label: '批量补料',
    value: 'batchSupplement',
  },
  {
    label: '批量改期',
    value: 'batchChangeDate',
  },
  {
    label: '布防/撤防',
    value: 'defence',
  },
]
// 项目类型
export const ProjectTypes = [
  { value: 0, label: '新建项目' },
  { value: 1, label: '扩建项目' },
  { value: 2, label: '改建项目' },
  { value: 3, label: '迁建项目' },
  { value: 4, label: '恢复项目' },
]
// 房屋类型
export const HouseTypes = [
  // { value: 0, label: '高层' },
  // { value: 1, label: '多层' },
  // { value: 2, label: '联排' },
  // { value: 3, label: '独栋' },
  // { value: 4, label: '商业' },
  // { value: 5, label: '其他' },
  { value: 1, label: '住宅' },
  { value: 2, label: '商业' },
  { value: 3, label: '设备房' },
]
// 住户类型
export const ClientTypes = [
  { value: 0, label: '业主' },
  { value: 1, label: '租户' },
  { value: 2, label: '业主家属' },
]
// 授权用户类型
export const AuthUserTypes = [
  ...ClientTypes,
  { value: 3, label: '员工' },
  { value: 4, label: '访客' },
]
// 临时人员类型
export const TemporaryUserTypes = [
  { value: 101, label: '快递' },
  { value: 102, label: '外卖' },
  { value: 103, label: '家政' },
  { value: 104, label: '安维' },
  { value: 105, label: '买房' },
  { value: 106, label: '租房' },
  { value: 107, label: '访客' },
  { value: 108, label: '其他' },
]
// 性别
export const Genders = [
  { value: 0, label: '男' },
  { value: 1, label: '女' },
]
// 证件类型
export const CredentialsTypes = [
  { value: 0, label: '身份证' },
  { value: 1, label: '护照' },
  { value: 2, label: '港澳通行证' },
  { value: 3, label: '台胞证' },
]
// 婚姻状态
export const MaritalStatus = [
  { value: 0, label: '未婚' },
  { value: 1, label: '已婚' },
  { value: 2, label: '离异' },
  { value: 3, label: '丧偶' },
]
// 学历
export const Educations = [
  { value: 0, label: '小学' },
  { value: 1, label: '初中' },
  { value: 2, label: '高中' },
  { value: 3, label: '大专' },
  { value: 4, label: '本科' },
  { value: 5, label: '硕士' },
  { value: 6, label: '博士' },
]
// 房屋使用状态
export const HouseUsageStatus = [
  { value: 0, label: '自住' },
  { value: 1, label: '放租' },
  { value: 2, label: '商用' },
  { value: 3, label: '闲置' },
  { value: 4, label: '其他' },
]
// 民族
export const Nations = [
  { code: '01', value: '汉族', label: '汉族' },
  { code: '02', value: '蒙古族', label: '蒙古族' },
  { code: '03', value: '回族', label: '回族' },
  { code: '04', value: '藏族', label: '藏族' },
  { code: '05', value: '维吾尔族', label: '维吾尔族' },
  { code: '06', value: '苗族', label: '苗族' },
  { code: '07', value: '彝族', label: '彝族' },
  { code: '08', value: '壮族', label: '壮族' },
  { code: '09', value: '布依族', label: '布依族' },
  { code: '10', value: '朝鲜族', label: '朝鲜族' },
  { code: '11', value: '满族', label: '满族' },
  { code: '12', value: '侗族', label: '侗族' },
  { code: '13', value: '瑶族', label: '瑶族' },
  { code: '14', value: '白族', label: '白族' },
  { code: '15', value: '土家族', label: '土家族' },
  { code: '16', value: '哈尼族', label: '哈尼族' },
  { code: '17', value: '哈萨克族', label: '哈萨克族' },
  { code: '18', value: '傣族', label: '傣族' },
  { code: '19', value: '黎族', label: '黎族' },
  { code: '20', value: '傈僳族', label: '傈僳族' },
  { code: '21', value: '佤族', label: '佤族' },
  { code: '22', value: '畲族', label: '畲族' },
  { code: '23', value: '高山族', label: '高山族' },
  { code: '24', value: '拉祜族', label: '拉祜族' },
  { code: '25', value: '水族', label: '水族' },
  { code: '26', value: '东乡族', label: '东乡族' },
  { code: '27', value: '纳西族', label: '纳西族' },
  { code: '28', value: '景颇族', label: '景颇族' },
  { code: '29', value: '柯尔克孜族', label: '柯尔克孜族' },
  { code: '30', value: '土族', label: '土族' },
  { code: '31', value: '达斡尔族', label: '达斡尔族' },
  { code: '32', value: '仫佬族', label: '仫佬族' },
  { code: '33', value: '羌族', label: '羌族' },
  { code: '34', value: '布朗族', label: '布朗族' },
  { code: '35', value: '撒拉族', label: '撒拉族' },
  { code: '36', value: '毛难族', label: '毛难族' },
  { code: '37', value: '仡佬族', label: '仡佬族' },
  { code: '38', value: '锡伯族', label: '锡伯族' },
  { code: '39', value: '阿昌族', label: '阿昌族' },
  { code: '40', value: '普米族', label: '普米族' },
  { code: '41', value: '塔吉克族', label: '塔吉克族' },
  { code: '42', value: '怒族', label: '怒族' },
  { code: '43', value: '乌孜别克族', label: '乌孜别克族' },
  { code: '44', value: '俄罗斯族', label: '俄罗斯族' },
  { code: '45', value: '鄂温克族', label: '鄂温克族' },
  { code: '46', value: '崩龙族', label: '崩龙族' },
  { code: '47', value: '保安族', label: '保安族' },
  { code: '48', value: '裕固族', label: '裕固族' },
  { code: '49', value: '京族', label: '京族' },
  { code: '50', value: '塔塔尔族', label: '塔塔尔族' },
  { code: '51', value: '独龙族', label: '独龙族' },
  { code: '52', value: '鄂伦春族', label: '鄂伦春族' },
  { code: '53', value: '赫哲族', label: '赫哲族' },
  { code: '54', value: '门巴族', label: '门巴族' },
  { code: '55', value: '珞巴族', label: '珞巴族' },
  { code: '56', value: '基诺族', label: '基诺族' },
  { code: '97', value: '其他', label: '其他' },
  { code: '98', value: '外国血统', label: '外国血统' },
]
// 厂商类型
export const SupplierTypes = [
  { value: 0, label: '门禁' },
  { value: 1, label: '停车' },
  { value: 2, label: '安防' },
  { value: 3, label: '楼控' },
  { value: 4, label: '智能家居' },
  { value: 5, label: '银行' },
  { value: 6, label: '围栏' },
  { value: 7, label: '电信AEP' },
  { value: 8, label: '网关' },
  { value: 20, label: '其他' },
]
// 设备状态
export const DeviceStatus = [
  { value: 0, label: '未激活' },
  { value: 1, label: '在线' },
  { value: 2, label: '离线' },
]
// 设备绑定状态
export const DeviceBindStatus = [
  { value: 0, label: '未绑定' },
  { value: 1, label: '已绑定' },
]
// 设备功能定义
export const FuncCategorys = [
  { value: 0, label: '标准功能' },
  { value: 1, label: '自定义功能' },
]
// 设备功能类型
export const FuncTypes = [
  { value: 0, label: '属性' },
  { value: 1, label: '事件' },
  { value: 2, label: '服务' },
]
// 设备功能数据类型
export const DataTypes = [
  { value: 0, label: '布尔型' },
  { value: 1, label: '数值型' },
  { value: 2, label: '字符串型' },
  { value: 3, label: '枚举型' },
]
// 设备功能数据传输类型
export const DataTransTypes = [
  { value: 0, label: '只上报' },
  { value: 1, label: '可上报可下发' },
  { value: 2, label: '只下发' },
]
// 门禁类型
export const AccessTypes = [
  { value: 0, label: '大门门禁' },
  { value: 1, label: '楼栋门禁' },
]
// 开门方式
export const OpenModes = [
  { value: 0, label: '人脸' },
  { value: 1, label: '远程' },
  { value: 2, label: '二维码' },
  { value: 3, label: '刷卡' },
  { value: 4, label: '可视对讲' },
  { value: 5, label: '蓝牙' },
]
// 授权方式
export const AuthorizationMethod = [
  { value: 0, label: '自动' },
  { value: 1, label: '人工' },
]
// 停车月卡套餐周期
export const ParkCardPackageCycle = [
  { value: 0, label: '自然周期' }, // 过月失效
  { value: 1, label: '非自然周期' }, // 几号到下个月的几号
]
// 停车月卡套餐基数
export const ParkCardPackageBase = [
  { value: 0, label: '天' },
  { value: 1, label: '月' },
  { value: 2, label: '季度' },
  { value: 3, label: '半年' },
  { value: 4, label: '年' },
]
// 有效状态
export const ValidStatus = [
  { value: 0, label: '已过期' },
  { value: 1, label: '正常' },
  { value: 2, label: '已注销' },
]
// 月卡办理业务类型
export const ParkCardBusinessTypes = [
  { value: 0, label: '发卡' },
  { value: 1, label: '延期' },
  { value: 2, label: '变更' },
  { value: 3, label: '注销' },
  { value: 4, label: '退款' },
]
// 支付方式（仅前端展示用）
export const PayTypes = [
  { value: 0, label: '微信' },
  { value: 1, label: '支付宝' },
  { value: 2, label: '现金' },
  { value: 3, label: '其他' },
]

// 安防事件状态
export const eventStatus = [
  { value: 0, label: '待处理' },
  { value: 1, label: '已处理' },
  { value: 2, label: '处理中' },
]

// 巡更类型
export const PatrolModeTypes = [
  { value: 0, label: '图片巡更' },
  { value: 1, label: '视频巡更' },
]

// 巡更任务完成情况
export const PatrolFinalStatus = [
  { value: 1, label: '已完成' },
  { value: 2, label: '已超时' },
  { value: 3, label: '已取消' },
]

// 巡更任务异常项状态
export const PatrolErrorStatus = [
  { value: 1, label: '正常' },
  { value: 0, label: '异常' },
]

// 楼控厂商初始化数据类型
export const BuildingSupplierTypes = [
  { value: 1, label: '告警范围配置信息' },
  { value: 2, label: '区域信息' },
  { value: 3, label: '设备信息' },
  { value: 4, label: '监控数据' },
  { value: 5, label: '能耗配置' },
  { value: 6, label: '告警类型' },
]

// 车牌颜色：BLUE 蓝 YELLOW 黄 BLACK 黑 WHITE 白 GREEN 绿 UNKNOW 其他
export const LicencePlateColor = [
  { value: 'BLUE', label: '蓝' },
  { value: 'YELLOW', label: '黄' },
  { value: 'BLACK', label: '黑' },
  { value: 'WHITE', label: '白' },
  { value: 'GREEN', label: '绿' },
  { value: 'UNKNOW', label: '其他' },
]

export const BindStatusOptions = [
  { label: '已绑定', value: 1 },
  { label: '未绑定', value: 0 },
]

export const InvitePassType = [
  { value: 0, label: '邀约中' },
  { value: 1, label: '已过期' },
  { value: 2, label: '已完成' },
]

export const ProtocolTypeOpt = [
  { value: 'mqtt', label: 'mqtt' },
  { value: 'modbus', label: 'modbus' },
  { value: 'opc da', label: 'opc da' },
  { value: 'opc ua', label: 'opc ua' },
  { value: 'bacnet', label: 'bacnet' },
  { value: 'siemens', label: 'siemens' },
  { value: 'http', label: 'http' },
  { value: 'tcp', label: 'tcp' },
]
