/*
 * @Author: linqibin
 * @Date: 2023-07-11 10:36:58
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-19 14:13:48
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Icon, Select } from '@/components'
import { Checkbox, Divider, Drawer, Input, Radio, Row, Tag, Typography } from 'antd'
import { useEffect, useState } from 'react'
import type { CheckedList } from '@/pages/facility/components/PersonSelect'
import PersonSelect from '@/pages/facility/components/PersonSelect'
import styles from './index.module.less'
import Label from '../components/Label'
import type { IBusiness } from '../components/Business'
import { ActId_Prefix, ExceptionHandleOpt } from '../const'
import Business from '../components/Business'
import Notify from '../components/Notify'

interface IP {
  visible: boolean
  onClose?: () => void
  onOk?: (data: any) => void
  node: FlowDesignNodeData
}

const WaitReceiveOrder: React.FC<IP> = ({ visible, onClose, node, onOk }) => {
  const [actId, setActId] = useState<string>('')
  const [actName, setName] = useState<string>('')
  const [showPersonSelect, setShowPersonSelect] = useState(false)
  const [selectedPersonList, setSelectedPersonList] = useState<CheckedList[]>([])
  const [forwardPersonList, setForwardPersonList] = useState<CheckedList[]>([])
  const [personType, setPersonType] = useState(0)
  const [business, setBusiness] = useState<IBusiness>({})
  const [assigneeExceptionMode, setAssigneeExceptionMode] = useState<number>()

  useEffect(() => {
    setName(node.name)
  }, [node.name])

  useEffect(() => {
    setActId(node.id)
  }, [node.id])

  const onSubmitPerson = (data: CheckedList[]) => {
    if (personType === 0) {
      setSelectedPersonList(data)
    } else if (personType === 1) {
      setForwardPersonList(data)
    }
    setShowPersonSelect(false)
  }

  const onDeletePerson = (key: string, type: number) => {
    if (type === 0) {
      setSelectedPersonList((list) => list.filter((item) => item.key !== key))
    } else if (type === 1) {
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
      return new Map(map)
    })
  }

  const [lastTaskChoiceAssignee, setLastTaskChoiceAssignee] = useState(0)

  const onConfirm = () => {
    onOk?.({
      actId: ActId_Prefix + actId,
      actName,
      actType: 'userTask',
      orderType: business.orderType,
      businessCode: business.businessCode,
      businessName: business.businessName,
      dispatchType: -1,
      notifyPromoter: checkedNotifyTypes.includes(2) ? 1 : 0,
      notifyAssignee: checkedNotifyTypes.includes(1) ? 1 : 0,
      multiMode: 0,
      lastTaskChoiceAssignee,
      assigneeExceptionMode: -1,
      actUserList: selectedPersonList.map((item) => ({
        actId: ActId_Prefix + actId,
        userId: item.id,
        userType: item.type === 'employee' ? 0 : 1,
        userName: item.name,
        operateType: 0,
      })),
      actNotifyConfigList: checkedNotifyTypes
        .map((type) => {
          const data = actNotifyConfigMap.get(type)
          if (!data) {
            return null
          }
          return {
            actId: ActId_Prefix + actId,
            notifyType: type,
            msgType: 1,
            msgTemplateId: data.msgTemplateId,
            actNotifyReceiverList: data.selectedPersonList.map((item: any) => ({
              receiverId: item.id,
              receiverName: item.name,
              receiverType: item.type === 'employee' ? 0 : 1,
            })),
          }
        })
        .filter((item) => item !== null),
    })
  }

  return (
    <>
      <Drawer
        visible={visible}
        title={
          <Row justify="space-between" align="middle">
            <Typography.Paragraph
              style={{ marginBottom: 0 }}
              editable={{
                onChange: setName,
                icon: (
                  <a style={{ marginLeft: 10 }}>
                    <Icon name="editor" color="#2F73E6" />
                  </a>
                ),
              }}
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
        <div>
          <Row>
            <Label>节点编码</Label>
            <span className={styles.help}>节点自定义编码</span>
          </Row>
          <Row style={{ marginBottom: 30 }}>
            <Input
              prefix={ActId_Prefix}
              maxLength={23}
              showCount
              value={actId}
              onChange={(e) => setActId(e.target.value)}
            />
          </Row>
          {/* --------- */}
          <Row>
            <Label required>节点业务状态</Label>
            <span className={styles.help}>流程流转到当前节点的状态显示</span>
          </Row>
          <Row style={{ marginBottom: 30 }}>
            <Business value={business} onChange={setBusiness} />
          </Row>
          {/* --------- */}
          <Row>
            <Label required>多人处理时的方式</Label>
          </Row>
          <Row style={{ marginBottom: 30 }}>
            <Radio.Group>
              <Row style={{ marginBottom: 6 }}>
                <Radio value="A">或审 多人中的一个人处理后流转下个节点</Radio>
              </Row>
              <Row>
                <Radio value="B">会审 全部人员处理后流转下个节点</Radio>
              </Row>
            </Radio.Group>
          </Row>
          {/* --------- */}
          <Row>
            <Label required>节点处理人</Label>
            <a
              onClick={() => {
                setShowPersonSelect(true)
                setPersonType(0)
              }}
            >
              设置
            </a>
          </Row>
          <Row style={{ marginBottom: 10 }}>
            <Radio.Group
              value={lastTaskChoiceAssignee}
              onChange={(e) => setLastTaskChoiceAssignee(e.target.value)}
            >
              <Radio value={0}>指定处理人</Radio>
              <Radio value={1}>由上一节点处理人选择</Radio>
            </Radio.Group>
          </Row>
          <Row style={{ marginBottom: 30 }}>
            {selectedPersonList.map((item) => (
              <Tag key={item.key} closable onClose={() => onDeletePerson(item.key, 0)}>
                {item.name}
              </Tag>
            ))}
          </Row>
          {/* --------- */}
          <Row>
            <Label required>处理人异常设置</Label>
          </Row>
          <Row style={{ marginBottom: 10 }}>
            <Checkbox.Group>
              <Checkbox value="A">相邻节点处理人相同自动跳过</Checkbox>
            </Checkbox.Group>
          </Row>
          <Row align="middle" style={{ marginBottom: assigneeExceptionMode === 2 ? 10 : 40 }}>
            <span>处理人为空时执行</span>
            <Select
              value={assigneeExceptionMode}
              onChange={setAssigneeExceptionMode}
              options={ExceptionHandleOpt}
              style={{ width: 140, marginLeft: 10 }}
            />
          </Row>
          {assigneeExceptionMode === 2 && (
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
                {forwardPersonList.map((item) => (
                  <Tag key={item.key} closable onClose={() => onDeletePerson(item.key, 1)}>
                    {item.name}
                  </Tag>
                ))}
              </Row>
            </>
          )}
          {/* --------- */}
          <Row>
            <Label>处理人操作</Label>
          </Row>
          <Row>
            <span className={styles.pass} style={{ marginRight: 40 }}>
              完成确认
            </span>
            <span>流程进入下一步</span>
          </Row>
        </div>
        <Divider type="horizontal" />
        <Row>
          <Label>提醒通知</Label>
        </Row>
        <Checkbox.Group onChange={setCheckedNotifyTypes as any} value={checkedNotifyTypes}>
          <Row style={{ marginBottom: 6 }} justify="space-between">
            <Checkbox value={1}>进入节点时，提醒处理人</Checkbox>
            <Icon name="edit" color="#2F73E6" onClick={() => onEditNotify(1)} />
          </Row>
          <Row>
            <Checkbox value={2}>进入节点时，提醒发起人</Checkbox>
            <Icon name="edit" color="#2F73E6" onClick={() => onEditNotify(2)} />
          </Row>
        </Checkbox.Group>
        <PersonSelect
          forceRender={false}
          visible={showPersonSelect}
          onCancel={() => setShowPersonSelect(false)}
          selectedList={personType === 0 ? selectedPersonList : forwardPersonList}
          onSubmit={onSubmitPerson}
        />
      </Drawer>
      <Notify
        visible={showNotify}
        onClose={() => setShowNotify(false)}
        onOk={onSubmitNotify}
        defaultData={actNotifyConfigMap.get(notifyType)}
      />
    </>
  )
}
export default WaitReceiveOrder
