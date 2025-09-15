/*
 * @Author: linqibin
 * @Date: 2023-07-11 10:36:58
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-21 15:49:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Icon, Select } from '@/components'
import {
  Checkbox,
  Divider,
  Drawer,
  Input,
  InputNumber,
  message,
  Radio,
  Row,
  Space,
  Switch,
  Tag,
  Typography,
} from 'antd'
import { useEffect, useState } from 'react'
import type { CheckedList } from '../components/User'
// import PersonSelect from '@/pages/facility/components/PersonSelect'
import UserSelect from '../components/User'
import styles from './index.module.less'
import { ActId_Prefix, AutoOperatorTypeOpt, ExceptionHandleOpt, TimeoutDateTypeOpt } from '../const'
import Label from '../components/Label'
import type { IBusiness } from '../components/Business'
import Business from '../components/Business'
import Notify from '../components/Notify'
import { Regs } from '@/utils/check'
import { useLocation } from '@/hooks'

export interface ConfigItems {
  /** 调度方式 */
  hasDispatchType: boolean
  /** 多实例，或审/会审 */
  hasMultiMode: boolean
  /** 节点处理人 */
  nodeHandler: null | {
    title: string
    /** 由上一节点处理人选择处理人 */
    lastTaskChoiceAssignee: boolean
  }
  /** 异常设置 */
  hasExceptionHandle: boolean
  /** 处理人操作标题 */
  handlerOptTitle?: string
  /** 处理人操作 */
  handlerOpt:
    | null
    | {
        title: string
        type: 'resolve' | 'reject'
        desc: string
      }[]
  /** 转交 */
  hasForward: boolean
  /** 通知设置 */
  hasNotify: boolean
  /** 名称可修改 */
  actNameEditable?: boolean
  /** 自定义节点状态 */
  actNameToBusiness?: boolean
  /** 开关 */
  hasSwitch?: boolean
}

interface IP {
  visible: boolean
  onClose?: () => void
  onOk?: (data: any) => void
  node: FlowDesignNodeData
  configItems: ConfigItems
}

const CommonConfig: React.FC<IP> = ({
  visible,
  onClose,
  node,
  onOk,
  configItems: {
    hasDispatchType,
    hasMultiMode,
    nodeHandler,
    hasExceptionHandle,
    handlerOptTitle,
    handlerOpt,
    hasForward,
    hasNotify,
    actNameEditable,
    actNameToBusiness,
    hasSwitch,
  },
}) => {
  const {
    query: { projectId },
  } = useLocation<{ projectId: number }>()
  // 开关状态
  const [openStatus, setOpenStatus] = useState<number>(1)
  // 基础设置/高级设置
  const [settingType, setSettingType] = useState<number>(1)
  // 节点编码
  const [actId, setActId] = useState<string>('')
  // 节点名称
  const [actName, setActName] = useState<string>('')
  // 派单 未设置情况为-1；设置时目前只有一种，默认1即可
  const [dispatchType, setDispatchType] = useState(true)
  // 抢单
  const [grabMode, setGrabMode] = useState(false)
  // 选择人员
  const [showPersonSelect, setShowPersonSelect] = useState(false)
  // 节点处理人
  const [selectedPersonList, setSelectedPersonList] = useState<CheckedList[]>([])
  // 异常转办人
  const [exceptionPersonList, setExceptionPersonList] = useState<CheckedList[]>([])
  // 转交人
  const [forwardPersonList, setForwardPersonList] = useState<CheckedList[]>([])
  // 人员类型 0-正常工单处理人；1-处理人异常时的转办人；2-转交操作里的转交人
  const [personType, setPersonType] = useState(0)
  // 工单类型+业务状态编码+业务状态名称
  const [business, setBusiness] = useState<IBusiness>({})
  // 相邻节点处理人相同自动通过：0-否；1-是
  const [assigneeSamePass, setAssigneeSamePass] = useState(false)
  // 处理人为空处理模式：0-不处理；1-通过；2-转办
  const [assigneeNullMode, setAssigneeNullMode] = useState(0)
  // 是否由上一节点处理人选择处理人：0-否；1-是
  const [lastTaskChoiceAssignee, setLastTaskChoiceAssignee] = useState(0)
  // 是否多实例模式，以及多实例的通过方式：0：否，1-或审，2-会审
  const [multiMode, setMultiMode] = useState(hasMultiMode ? 1 : 0)
  // 超时设置开关
  const [timeoutMode, setTimeoutMode] = useState(0)
  // 超时自动操作类型
  const [autoOperatorType, setAutoOperatorType] = useState(1)
  // 超时时间单位
  const [timeoutDateType, setTimeoutDateType] = useState('minute')
  // 超时时间
  const [timeoutValue, setTimeoutValue] = useState<number | null>(null)
  // 超时通知时间单位
  const [noticeDateType, setNoticeDateType] = useState<string>()
  // 超时通知时间
  const [noticeValue, setNoticeValue] = useState<number | null>(null)

  const onSubmitPerson = (data: CheckedList[]) => {
    if (personType === 0) {
      setSelectedPersonList(data)
    } else if (personType === 1) {
      setExceptionPersonList(data)
    } else if (personType === 2) {
      setForwardPersonList(data)
    }
    setShowPersonSelect(false)
  }

  const onDeletePerson = (key: string, type: number) => {
    if (type === 0) {
      setSelectedPersonList((list) => list.filter((item) => item.key !== key))
    } else if (type === 1) {
      setExceptionPersonList((list) => list.filter((item) => item.key !== key))
    } else if (type === 2) {
      setForwardPersonList((list) => list.filter((item) => item.key !== key))
    }
  }

  const [showNotify, setShowNotify] = useState(false)
  const [checkedNotifyTypes, setCheckedNotifyTypes] = useState<number[]>([])
  const [notifyType, setNotifyType] = useState<number>()
  const onEditNotify = (v: number) => {
    console.log(v)
    setShowNotify(true)
    setNotifyType(v)
  }

  const [actNotifyConfigMap, setActNotifyConfigMap] = useState<Map<any, any>>(new Map())

  const onSubmitNotify = (data: any) => {
    console.log(data)
    setShowNotify(false)
    setActNotifyConfigMap((map) => {
      map.set(notifyType, data)
      console.log(map)
      return new Map(map)
    })
  }

  const onCheckNotifyType = (v: number, checked: boolean) => {
    if (checked) {
      setCheckedNotifyTypes((pre) => [...pre, v])
    } else {
      setCheckedNotifyTypes((pre) => pre.filter((p) => p !== v))
    }
  }

  useEffect(() => {
    if (!visible) {
      return
    }
    console.log(node)
    setActName(node.name)
    setActId(node.id?.replace(ActId_Prefix, ''))
    setSettingType(1)

    if (hasSwitch) {
      // console.log(node.actConfig.openStatus)
      setOpenStatus(node.actConfig.openStatus)
    }
    console.log(node.actConfig)
    setBusiness({
      orderType: node.actConfig.orderType,
      businessCode: node.actConfig.businessCode,
      businessName: node.actConfig.businessName,
    })

    if (!node.actConfig?.actId) {
      return
    }
    if (!!nodeHandler) {
      setTimeoutMode(node.actConfig.timeoutMode)
      setTimeoutValue(node.actConfig.timeoutValue)
      setTimeoutDateType(node.actConfig.timeoutDateType)
      setAutoOperatorType(node.actConfig.autoOperatorType)
      setNoticeValue(node.actConfig.noticeValue)
      setNoticeDateType(node.actConfig.noticeDateType)
    }
    // setDispatchType(node.actConfig.dispatchType === 0 ? true : false)
    setGrabMode(node.actConfig.grabMode === 1)

    const notifyTypes: number[] = []
    if (node.actConfig.notifyAssignee === 1) {
      notifyTypes.push(1)
    }
    if (node.actConfig.notifyPromoter === 1) {
      notifyTypes.push(2)
    }
    if (node.actConfig?.actNotifyConfigList?.find((item) => item.notifyType === 3)) {
      notifyTypes.push(3)
    }
    setCheckedNotifyTypes(notifyTypes)

    setActNotifyConfigMap((map) => {
      new Array(1, 2, 3).forEach((type) => {
        map.set(
          type,
          node.actConfig.actNotifyConfigList
            ?.filter((item: any) => item.notifyType === type)
            .map((item: any) => ({
              isOpen: true,
              msgType: item.msgType,
              notifyType: item.notifyType,
              // eslint-disable-next-line max-nested-callbacks
              actNotifyReceiverList: item.actNotifyReceiverList?.map((v: any) => ({
                id: v.receiverId,
                name: v.receiverName,
                type: v.receiverType === 0 ? 'employee' : 'post',
                key: `${v.receiverType === 0 ? 'employee' : 'post'}_${v.receiverId}`,
              })),
            })),
        )
      })
      console.log(map)
      return new Map(map)
    })

    setLastTaskChoiceAssignee(node.actConfig.lastTaskChoiceAssignee ?? 0)
    setMultiMode(node.actConfig.multiMode ?? 0)
    setAssigneeSamePass(node.actConfig.assigneeSamePass === 1 ? true : false)
    setAssigneeNullMode(node.actConfig.assigneeNullMode ?? 0)

    setSelectedPersonList(
      node.actConfig.actUserList
        ?.filter((item: any) => item.operateType === 0)
        .map((item: any) => ({
          id: item.userId,
          name: item.userName,
          type: item.userType === 0 ? 'employee' : 'post',
          key: `${item.userType === 0 ? 'employee' : 'post'}_${item.userId}`,
        })) ?? [],
    )

    setExceptionPersonList(
      node.actConfig.actUserList
        ?.filter((item: any) => item.operateType === 1)
        .map((item: any) => ({
          id: item.userId,
          name: item.userName,
          type: item.userType === 0 ? 'employee' : 'post',
          key: `${item.userType === 0 ? 'employee' : 'post'}_${item.userId}`,
        })) ?? [],
    )

    setForwardPersonList(
      node.actConfig.actUserList
        ?.filter((item: any) => item.operateType === 2)
        .map((item: any) => ({
          id: item.userId,
          name: item.userName,
          type: item.userType === 0 ? 'employee' : 'post',
          key: `${item.userType === 0 ? 'employee' : 'post'}_${item.userId}`,
        })) ?? [],
    )
  }, [hasSwitch, node, node.actConfig, node.id, node.name, nodeHandler, visible])

  useEffect(() => {
    console.log('actNameToBusiness----', actNameToBusiness)
    if (actNameEditable && actNameToBusiness) {
      setBusiness((pre) => ({ ...pre, businessName: actName }))
    }
  }, [actName, actNameEditable, actNameToBusiness])

  const convertToMinutes = (value: number | null, dateType: string | undefined) => {
    if (!value || !dateType) return 0
    switch (dateType) {
      case 'minute':
        return value
      case 'hour':
        return value * 60
      case 'day':
        return value * 24 * 60
      default:
        return 0
    }
  }

  // 比较两个时间
  const compareTime = () => {
    const timeoutMinutes = convertToMinutes(timeoutValue, timeoutDateType)
    const noticeMinutes = convertToMinutes(noticeValue, noticeDateType)
    return timeoutMinutes > noticeMinutes
  }

  const onConfirm = () => {
    if (!actName.trim()) {
      return message.info('请输入节点名称')
    }
    if (!actId.trim()) {
      return message.info('请输入节点编码')
    }
    if (!Regs.en_Num.test(actId)) {
      return message.info('节点编码只能由英文、_和数字组成')
    }
    if (!business.orderType || !business.businessCode) {
      return message.info('请选择节点业务状态')
    }
    if (hasMultiMode && !multiMode) {
      return message.info('请选择多人处理时的方式')
    }
    if (nodeHandler && !lastTaskChoiceAssignee && !selectedPersonList.length) {
      return message.info('请选择节点处理人')
    }
    if (hasForward && !forwardPersonList.length) {
      return message.info('请选择转交人')
    }
    if (hasExceptionHandle && assigneeNullMode === 2 && !exceptionPersonList.length) {
      return message.info('请选择处理人异常时的转交人')
    }

    console.log(business)

    const timeoutSetting = !!nodeHandler
      ? timeoutMode === 1
        ? {
            timeoutMode,
            autoOperatorType,
            timeoutDateType,
            timeoutValue,
            noticeDateType,
            noticeValue,
          }
        : { timeoutMode }
      : {}

    if (!!nodeHandler && timeoutMode === 1) {
      if (!timeoutValue) {
        return message.info('请设置超时自动处理时间')
      }
      if (noticeValue && noticeDateType) {
        if (!compareTime()) {
          return message.info('预警时间必须小于超时时间')
        }
      }
    }

    const params: any = {
      actId: ActId_Prefix + actId,
      actName,
      actType: 'userTask',
      orderType: business.orderType,
      businessCode: business.businessCode,
      businessName: business.businessName,
      // dispatchType: dispatchType ? 0 : -1,
      dispatchMode: hasDispatchType ? 1 : 0,
      grabMode: hasDispatchType ? +grabMode : 0,
      notifyPromoter: checkedNotifyTypes.includes(2) ? 1 : 0,
      notifyAssignee: checkedNotifyTypes.includes(1) ? 1 : 0,
      multiMode,
      lastTaskChoiceAssignee: nodeHandler?.lastTaskChoiceAssignee ? lastTaskChoiceAssignee : 0,
      assigneeSamePass: assigneeSamePass ? 1 : 0,
      assigneeNullMode,
      actUserList: [
        ...selectedPersonList.map((item) => ({
          actId: ActId_Prefix + actId,
          userId: item.id,
          userType: item.type === 'employee' ? 0 : 1,
          userName: item.name,
          operateType: 0,
        })),
        ...exceptionPersonList.map((item) => ({
          actId: ActId_Prefix + actId,
          userId: item.id,
          userType: item.type === 'employee' ? 0 : 1,
          userName: item.name,
          operateType: 1,
        })),
        ...forwardPersonList.map((item) => ({
          actId: ActId_Prefix + actId,
          userId: item.id,
          userType: item.type === 'employee' ? 0 : 1,
          userName: item.name,
          operateType: 2,
        })),
      ],
      actNotifyConfigList: checkedNotifyTypes
        .map((type) => {
          const data = actNotifyConfigMap.get(type)
          console.log(data)
          if (!data) {
            return null
          }
          const list = data.filter((item: any) => item.isOpen)
          if (!list.length) {
            return null
          }
          return list.map((item: any) => ({
            actId: ActId_Prefix + actId,
            notifyType: type,
            msgType: item.msgType,
            actNotifyReceiverList: item.actNotifyReceiverList?.map((act: any) => ({
              receiverId: act.id,
              receiverName: act.name,
              receiverType: act.type === 'employee' ? 0 : 1,
            })),
          }))
        })
        .flat()
        .filter((item) => item !== null),
      ...timeoutSetting,
    }
    if (hasSwitch) {
      params.openStatus = openStatus
    }
    onOk?.(params)
  }

  return (
    <>
      <Drawer
        open={visible}
        title={
          <Row justify="space-between" align="middle">
            <Typography.Paragraph
              style={{ marginBottom: 0, width: 250 }}
              editable={
                actNameEditable
                  ? {
                      maxLength: 15,
                      onChange: setActName,
                      icon: (
                        <a style={{ marginLeft: 10 }}>
                          <Icon name="editor" color="#2F73E6" />
                        </a>
                      ),
                    }
                  : false
              }
            >
              {actName}
            </Typography.Paragraph>
            <Button type="primary" onClick={onConfirm}>
              确定
            </Button>
          </Row>
        }
        onClose={onClose}
        width={600}
        zIndex={999}
      >
        {hasSwitch && (
          <Row style={{ marginBottom: 30 }}>
            <Label required>开启</Label>
            <Switch value={!!openStatus} onChange={(e) => setOpenStatus(+e)} />
          </Row>
        )}
        {!!nodeHandler && (
          <Row style={{ marginBottom: 30 }}>
            <Radio.Group
              optionType="button"
              buttonStyle="solid"
              value={settingType}
              onChange={(e) => setSettingType(e.target.value)}
              options={[
                { label: '基础设置', value: 1 },
                { label: '高级设置', value: 2 },
              ]}
            />
          </Row>
        )}
        {settingType === 1 ? (
          <>
            <Row>
              <Label required>节点编码</Label>
              <span className={styles.help}>节点自定义编码</span>
            </Row>
            <Row style={{ marginBottom: 30 }}>
              <Input
                prefix={ActId_Prefix}
                maxLength={23}
                showCount
                value={actId}
                onChange={(e) => setActId(e.target.value)}
                disabled
              />
            </Row>
            {/* --------- */}
            <Row>
              <Label required>节点业务状态</Label>
              <span className={styles.help}>流程流转到当前节点的状态显示</span>
            </Row>
            <Row style={{ marginBottom: 30 }}>
              {!!actNameToBusiness ? (
                <Space>
                  <Select
                    options={[{ value: 'EMERGENCY_PLAN', label: '应急预案' }]}
                    style={{ width: 180 }}
                    disabled
                    value={node.actConfig?.orderType}
                  />
                  <Input style={{ width: 180 }} disabled value={actName} />
                </Space>
              ) : (
                <Business value={business} onChange={setBusiness} isCreate={!nodeHandler} />
              )}
            </Row>
            {/* --------- */}
            {hasDispatchType && (
              <>
                <Row>
                  <Label>调度方式</Label>
                </Row>
                <Row style={{ marginBottom: 30 }}>
                  <Checkbox
                    checked={dispatchType}
                    onChange={(e) => setDispatchType(e.target.checked)}
                    disabled
                  >
                    派单模式
                  </Checkbox>
                  <Checkbox checked={grabMode} onChange={(e) => setGrabMode(e.target.checked)}>
                    抢单模式
                  </Checkbox>
                </Row>
              </>
            )}
            {/* --------- */}
            {hasMultiMode && (
              <>
                <Row>
                  <Label required>多人处理时的方式</Label>
                </Row>
                <Row style={{ marginBottom: 30 }}>
                  <Radio.Group value={multiMode} onChange={(e) => setMultiMode(e.target.value)}>
                    <Row style={{ marginBottom: 6 }}>
                      <Radio value={1}>或审 多人中的一个人处理后流转下个节点</Radio>
                    </Row>
                    <Row>
                      <Radio value={2}>会审 全部人员处理后流转下个节点</Radio>
                    </Row>
                  </Radio.Group>
                </Row>
              </>
            )}
            {/* --------- */}
            {!!nodeHandler && (
              <>
                <Row>
                  <Label required>{nodeHandler.title ?? '节点处理人'}</Label>
                  {(!nodeHandler.lastTaskChoiceAssignee || lastTaskChoiceAssignee === 0) && (
                    <a
                      onClick={() => {
                        setShowPersonSelect(true)
                        setPersonType(0)
                      }}
                    >
                      设置
                    </a>
                  )}
                </Row>
                {nodeHandler.lastTaskChoiceAssignee && (
                  <Row style={{ marginBottom: 20 }}>
                    <Radio.Group
                      value={lastTaskChoiceAssignee}
                      onChange={(e) => setLastTaskChoiceAssignee(e.target.value)}
                    >
                      <Radio value={0}>指定处理人</Radio>
                      <Radio value={1}>由上一节点处理人选择</Radio>
                    </Radio.Group>
                  </Row>
                )}
                {(!nodeHandler.lastTaskChoiceAssignee || lastTaskChoiceAssignee === 0) && (
                  <Row style={{ marginBottom: 30 }}>
                    {selectedPersonList.map((item) => (
                      <Tag key={item.key} closable onClose={() => onDeletePerson(item.key, 0)}>
                        {item.name}
                      </Tag>
                    ))}
                  </Row>
                )}
              </>
            )}
            {hasExceptionHandle && (
              <>
                <Row>
                  <Label required>处理人异常设置</Label>
                </Row>
                <Row style={{ marginBottom: 10 }}>
                  <Checkbox
                    checked={assigneeSamePass}
                    disabled
                    onChange={(e) => setAssigneeSamePass(e.target.checked)}
                  >
                    相邻节点处理人相同自动跳过
                  </Checkbox>
                </Row>
                <Row align="middle" style={{ marginBottom: assigneeNullMode === 2 ? 10 : 40 }}>
                  <span>处理人为空时执行</span>
                  <Select
                    value={assigneeNullMode}
                    onChange={setAssigneeNullMode}
                    options={ExceptionHandleOpt}
                    style={{ width: 140, marginLeft: 10 }}
                  />
                </Row>
                {assigneeNullMode === 2 && (
                  <>
                    <Row>
                      <Label required>转交人</Label>
                      <a
                        onClick={() => {
                          setShowPersonSelect(true)
                          setPersonType(1)
                        }}
                      >
                        设置
                      </a>
                    </Row>
                    <Row style={{ marginBottom: 30 }}>
                      {exceptionPersonList.map((item) => (
                        <Tag key={item.key} closable onClose={() => onDeletePerson(item.key, 1)}>
                          {item.name}
                        </Tag>
                      ))}
                    </Row>
                  </>
                )}
              </>
            )}
            {/* --------- */}
            {!!handlerOpt && (
              <>
                <Row>
                  <Label>{handlerOptTitle ?? '处理人操作'}</Label>
                </Row>
                {handlerOpt.map((item, index) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <Row key={index}>
                    <span className={styles[item.type]} style={{ marginRight: 40 }}>
                      {item.title}
                    </span>
                    <span>{item.desc}</span>
                  </Row>
                ))}
              </>
            )}
            {/* ----------- */}
            {hasForward && (
              <>
                <Row style={{ marginTop: 30 }}>
                  <Label required>转交人</Label>
                  <a
                    onClick={() => {
                      setShowPersonSelect(true)
                      setPersonType(2)
                    }}
                  >
                    设置
                  </a>
                </Row>
                <Row style={{ marginBottom: 30 }}>
                  {forwardPersonList.map((item) => (
                    <Tag key={item.key} closable onClose={() => onDeletePerson(item.key, 2)}>
                      {item.name}
                    </Tag>
                  ))}
                </Row>
              </>
            )}
            {/* ----------- */}
            <Divider type="horizontal" />
            {hasNotify && (
              <>
                <Row>
                  <Label>提醒通知</Label>
                </Row>
                <Row style={{ marginBottom: 6 }}>
                  <Checkbox
                    value={1}
                    checked={checkedNotifyTypes.includes(1)}
                    onChange={(e) => onCheckNotifyType(1, e.target.checked)}
                  >
                    进入节点时，提醒处理人
                  </Checkbox>
                  <Space
                    style={{ marginLeft: 20, cursor: 'pointer' }}
                    onClick={() => onEditNotify(1)}
                  >
                    <Icon name="edit" color="#2F73E6" />
                    {actNotifyConfigMap.get(1)?.filter?.((item: any) => item.isOpen)?.length > 0 ? (
                      <span style={{ color: '#52c41a' }}>已设置</span>
                    ) : (
                      <span style={{ color: '#faad14' }}>未设置</span>
                    )}
                  </Space>
                </Row>
                <Row>
                  <Checkbox
                    value={2}
                    checked={checkedNotifyTypes.includes(2)}
                    onChange={(e) => onCheckNotifyType(2, e.target.checked)}
                  >
                    流程节点通过时，提醒发起人
                  </Checkbox>
                  <Space
                    style={{ marginLeft: 20, cursor: 'pointer' }}
                    onClick={() => onEditNotify(2)}
                  >
                    <Icon name="edit" color="#2F73E6" />
                    {actNotifyConfigMap.get(2)?.filter?.((item: any) => item.isOpen)?.length > 0 ? (
                      <span style={{ color: '#52c41a' }}>已设置</span>
                    ) : (
                      <span style={{ color: '#faad14' }}>未设置</span>
                    )}
                  </Space>
                </Row>
              </>
            )}
            {(!!nodeHandler || hasExceptionHandle || hasForward) && (
              <UserSelect
                projectId={projectId}
                forceRender={false}
                visible={showPersonSelect}
                onCancel={() => setShowPersonSelect(false)}
                selectedList={
                  personType === 0
                    ? selectedPersonList
                    : personType === 1
                    ? exceptionPersonList
                    : forwardPersonList
                }
                onSubmit={onSubmitPerson}
              />
            )}
          </>
        ) : (
          <>
            <Row style={{ marginBottom: 30 }}>
              <Label>超时设置</Label>
              <Switch value={!!timeoutMode} onChange={(v) => setTimeoutMode(+v)} />
            </Row>
            {!!timeoutMode && (
              <>
                <Row>
                  <Label required>超时自动处理</Label>
                </Row>
                <Row style={{ marginBottom: 30 }}>
                  <Space>
                    <span>超过</span>
                    <InputNumber
                      value={timeoutValue}
                      onChange={setTimeoutValue}
                      style={{ width: 120 }}
                      min={0}
                    />
                    <Select
                      value={timeoutDateType}
                      onChange={setTimeoutDateType}
                      options={TimeoutDateTypeOpt}
                      style={{ width: 80 }}
                    />
                    <span>未处理时</span>
                    <Select
                      value={autoOperatorType}
                      onChange={setAutoOperatorType}
                      options={AutoOperatorTypeOpt}
                      style={{ width: 140 }}
                    />
                  </Space>
                </Row>
                <Row>
                  <Label>超时预警设置</Label>
                </Row>
                <Row>
                  <Row>
                    <Space>
                      <span>距离超时时间点</span>
                      <InputNumber
                        value={noticeValue}
                        onChange={setNoticeValue}
                        style={{ width: 120 }}
                      />
                      <Select
                        value={noticeDateType}
                        onChange={setNoticeDateType}
                        options={TimeoutDateTypeOpt}
                        style={{ width: 80 }}
                        allowClear
                      />
                    </Space>
                  </Row>
                  <Row style={{ marginTop: 12 }}>
                    <Checkbox
                      value={3}
                      checked={checkedNotifyTypes.includes(3)}
                      onChange={(e) => onCheckNotifyType(3, e.target.checked)}
                    >
                      流程即将超时提醒当前节点处理人
                    </Checkbox>
                    <Space
                      style={{ marginLeft: 20, cursor: 'pointer' }}
                      onClick={() => onEditNotify(3)}
                    >
                      <Icon name="edit" color="#2F73E6" />
                      {actNotifyConfigMap.get(3)?.filter?.((item: any) => item.isOpen)?.length >
                      0 ? (
                        <span style={{ color: '#52c41a' }}>已设置</span>
                      ) : (
                        <span style={{ color: '#faad14' }}>未设置</span>
                      )}
                    </Space>
                  </Row>
                </Row>
              </>
            )}
          </>
        )}
      </Drawer>
      {hasNotify && (
        <Notify
          visible={showNotify}
          onClose={() => setShowNotify(false)}
          onOk={onSubmitNotify}
          defaultData={actNotifyConfigMap.get(notifyType)}
        />
      )}
    </>
  )
}
export default CommonConfig
