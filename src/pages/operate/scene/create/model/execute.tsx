/*
 * @Author: linqibin
 * @Date: 2023-04-19 10:13:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 16:18:12
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Icon, Modal, Table } from '@/components'
import { useCallback, useContext, useMemo, useState } from 'react'
import Tree from './tree'
import Condition from './condition'
import { OrderColumns, MsgColumns, generateNewProduct, ReservePlanColumns } from '../const'
import styles from './execute.module.less'
import { ExecuteCtx } from './context'
import { ModeContext } from '../index'
import { generateProductTree, generateDeviceTree, generateConditionTags } from './generate'
import { getUUID } from '@/utils/tool'
import { useColumn } from '@/hooks'
import { DeviceList } from '../device'
import WorkOrder from '../order'
import MessageForm from '../message'
import PlanForm from '../plan'

const ExecuteModel: React.FC = () => {
  const { mode, conditionTemplate } = useContext(ModeContext)

  const {
    activeProductList,
    setActiveProductList,
    workOrderList,
    setWorkOrderList,
    messageList,
    setMessageList,
    reservePlanList,
    setReservePlanList,
  } = useContext(ExecuteCtx)
  // 产品code
  const [productCode, setProductCode] = useState<string>()

  // 场景模板-构建产品树
  const productTree = useMemo(() => {
    if (mode === 'scene') {
      return []
    }
    return generateProductTree(activeProductList)
  }, [mode, activeProductList])

  // 场景-构建设备树
  const deviceTree = useMemo(() => {
    if (mode === 'template') {
      return []
    }
    return generateDeviceTree(activeProductList)
  }, [activeProductList, mode])
  // 配置条件表单对象
  const [conditionForm] = Form.useForm()
  // 配置条件弹窗标记
  const [showCondition, setShowCondition] = useState(false)
  // 设备/产品节点key
  const [nodeKey, setNodeKey] = useState<React.Key>()
  // 点击添加配置条件
  const onAddCondition = useCallback((node) => {
    console.log(node)
    setShowCondition(true)
    setNodeKey(node.key)
    setProductCode(node.productCode)
  }, [])
  // 删除配置条件
  const onDeleteCondition = useCallback(
    (node, condition) => {
      if (mode === 'template') {
        setActiveProductList?.((pre) => {
          const cur = pre.find((item) => item.productId === node.key)
          if (!cur) {
            return pre
          }
          cur[condition.type] = cur[condition.type]?.filter((c: any) => c.id !== condition.id)
          cur.conditionTags = cur.conditionTags?.filter((c) => c.id !== condition.id)
          return [...pre]
        })
      }
      // 场景设备
      setActiveProductList?.((pre) => {
        const cur = pre.find((item) => item.devId === node.key)
        if (!cur) {
          return pre
        }
        cur[condition.type] = cur[condition.type]?.filter((c: any) => c.id !== condition.id)
        cur.conditionTags = cur.conditionTags?.filter((c) => c.id !== condition.id)
        return [...pre]
      })
    },
    [mode, setActiveProductList],
  )
  // 提交配置条件，处理设备数据，插入eventsList，attributeList
  const onSubmitCondition = (name: string, value: any) => {
    setShowCondition(false)
    if (mode === 'template') {
      setActiveProductList?.((pre) => {
        const cur = pre.find((item) => item.productId === nodeKey)
        if (!cur) {
          return pre
        }
        const uuid = getUUID()
        cur[name] = [...(cur[name] ?? []), { ...value, id: uuid }]
        cur.conditionTags = [
          ...(cur.conditionTags ?? []),
          ...generateConditionTags(name, value, uuid),
        ]
        return [...pre]
      })
      return
    }
    // 设备
    setActiveProductList?.((pre) => {
      const cur = pre.find((item) => item.devId === nodeKey)
      if (!cur) {
        return pre
      }
      const uuid = getUUID()
      cur[name] = [...(cur[name] ?? []), { ...value, id: uuid }]
      cur.conditionTags = [
        ...(cur.conditionTags ?? []),
        ...generateConditionTags(name, value, uuid),
      ]
      return [...pre]
    })
  }
  const [modal, contextHolder] = Modal.useModal()
  // 删除产品或设备
  const onDeleteDevice = useCallback(
    (node: any) => {
      modal.confirm({
        title: `删除${
          mode === 'scene'
            ? node.level === 1
              ? '产品组【' + node.productName + '】下的所有设备'
              : '设备【' + node.deviceName + '】'
            : node.level === 1
            ? '所有产品'
            : '产品【' + node.productName + '】'
        }？`,
        centered: true,
        onOk: () => {
          setActiveProductList?.((pre) => {
            if (mode === 'template') {
              // 删除全部
              if (node.level === 1) {
                return []
              }
              // 删除指定产品
              return pre.filter((item) => item.productId !== node.productId)
            }
            // 产品
            if (node.level === 1) {
              return pre.filter((item) => item.productId !== node.productId)
            }
            // 设备
            return pre.map((item) => {
              if (item.productId === node.productId && item.devId === node.devId) {
                return {
                  ...item,
                  devId: undefined,
                  deviceCode: undefined,
                  deviceName: undefined,
                }
              }
              return { ...item }
            })
          })
        },
      })
    },
    [modal, mode, setActiveProductList],
  )
  // 工单弹窗标记
  const [showOrder, setShowOrder] = useState(false)
  // 工单表单对象
  const [workOrderForm] = Form.useForm()
  // 工单临时key
  const [orderKey, setOrderKey] = useState<number>()
  // 工单表格
  const workOrderSource = useMemo(() => {
    return workOrderList.map((item, index) => ({
      ...item,
      key: index,
    }))
  }, [workOrderList])
  // 删除所有工单
  const onDeleteAllWorkOrder = () => {
    modal.confirm({
      title: '删除设备告警工单？',
      centered: true,
      onOk: () => {
        setWorkOrderList?.([])
      },
    })
  }
  // 删除单条工单
  const onDeleteWorkOrder = (record: (typeof workOrderSource)[0]) => {
    setWorkOrderList?.((pre) => {
      pre.splice(record.key, 1)
      return [...pre]
    })
  }
  // 编辑单条工单
  const onEditWorkOrder = (value: (typeof workOrderList)[0]) => {
    setShowOrder(false)
    setWorkOrderList?.((pre) => {
      return pre.map((item, idx) => {
        if (idx === orderKey) {
          return {
            ...item,
            ...value,
          }
        }
        return item
      })
    })
  }
  // 编辑删除单条工单配置
  const [workOrderColumns] = useColumn({
    _columns: OrderColumns,
    actions: ['edit', 'delete'],
    admin: true,
    fixed: 'right',
    width: 100,
    onClick: (type, record: (typeof workOrderSource)[0]) => {
      if (type === 'edit') {
        setOrderKey(record.key)
        workOrderForm.setFieldsValue({
          ...record,
          rule: {
            ruleTimeHour: record.ruleTimeHour,
            ruleTimeMin: record.ruleTimeMin,
          },
        })
        setShowOrder(true)
      } else if (type === 'delete') {
        onDeleteWorkOrder(record)
      }
    },
  })

  // 消息弹窗标记
  const [showMsg, setShowMsg] = useState(false)
  // 消息表单对象
  const [msgForm] = Form.useForm()
  // 消息临时key
  const [msgKey, setMsgKey] = useState<number>()
  // 消息表格
  const msgSource = useMemo(() => {
    return messageList.map((item, index) => ({
      ...item,
      key: index,
    }))
  }, [messageList])
  // 删除所有消息通知
  const onDeleteAllMessage = () => {
    modal.confirm({
      title: '删除设备告警消息通知？',
      centered: true,
      onOk: () => {
        setMessageList?.([])
      },
    })
  }
  // 删除单条消息通知
  const onDeleteMessage = (record: (typeof msgSource)[0]) => {
    setMessageList?.((pre) => {
      pre.splice(record.key, 1)
      return [...pre]
    })
  }
  // 编辑单条消息通知
  const onEditMessage = (value: any) => {
    if (typeof msgKey !== 'number') {
      return
    }
    setShowMsg(false)
    setMessageList?.((pre) => {
      pre.splice(msgKey, 1)
      return [...value, ...pre]
    })
  }
  // 编辑删除单条消息配置
  const [msgColumns] = useColumn({
    _columns: [
      ...MsgColumns,
      ...[
        mode === 'template'
          ? {}
          : {
              key: 'messageUserList',
              title: '通知对象',
              render: (user: any) => {
                return user?.map((item: any) => item.userName)?.join(',')
              },
            },
      ],
    ],
    actions: ['edit', 'delete'],
    admin: true,
    fixed: 'right',
    width: 100,
    onClick: (type, record: (typeof msgSource)[0]) => {
      if (type === 'delete') {
        onDeleteMessage(record)
      } else if (type === 'edit') {
        setMsgKey(record.key)
        setShowMsg(true)
        msgForm.setFieldsValue({
          ...record,
          rules: [
            {
              ruleName: record.ruleName,
              notifyContent: record.notifyContent,
              notifyDescription: record.notifyDescription,
              notifyMethod: record.notifyMethod,
              displayMethod: record.displayMethod,
              notifyTerminal: record.notifyTerminal?.split(',')?.map((item) => +item),
              pushLevel: record.pushLevel?.split(',')?.map((item) => +item),
              pushLevelName: record.pushLevelName?.split(','),
              messageUserList: record.messageUserList,
              ruleTime: {
                ruleTimeHour: record.ruleTimeHour,
                ruleTimeMin: record.ruleTimeMin,
              },
            },
          ],
        })
      }
    },
  })

  // 预案弹窗标记
  const [showPlan, setShowPlan] = useState(false)
  // 预案表单对象
  const [planForm] = Form.useForm()
  // 预案临时key
  const [planKey, setPlanKey] = useState<number>()
  // 预案表格
  const reservePlanSource = useMemo(() => {
    return reservePlanList.map((item, index) => ({
      ...item,
      key: index,
    }))
  }, [reservePlanList])
  // 删除所有预案
  const onDeleteAllReservePlan = () => {
    modal.confirm({
      title: '删除应急预案？',
      centered: true,
      onOk: () => {
        setReservePlanList?.([])
      },
    })
  }
  // 删除单条预案
  const onDeleteReservePlan = (record: (typeof workOrderSource)[0]) => {
    setReservePlanList?.((pre) => {
      pre.splice(record.key, 1)
      return [...pre]
    })
  }
  // 编辑单条预案
  const onEditReservePlan = (value: (typeof workOrderList)[0]) => {
    setShowPlan(false)
    setReservePlanList?.((pre) => {
      return pre.map((item, idx) => {
        if (idx === planKey) {
          return {
            ...item,
            ...value,
          }
        }
        return item
      })
    })
  }
  // 编辑删除单条预案配置
  const [reservePlanColumns] = useColumn({
    _columns: ReservePlanColumns,
    actions: ['edit', 'delete'],
    admin: true,
    fixed: 'right',
    width: 100,
    onClick: (type, record: (typeof workOrderSource)[0]) => {
      if (type === 'edit') {
        setPlanKey(record.key)
        planForm.setFieldsValue(record)
        setShowPlan(true)
      } else if (type === 'delete') {
        onDeleteReservePlan(record)
      }
    },
  })

  // 产品id
  const [productId, setProductId] = useState<number>()
  // 关联设备弹窗显示标记
  const [showAddDevice, setShowAddDevice] = useState(false)
  // 关联设备
  const onAddDevice = (item: (typeof deviceTree)[0]) => {
    setProductId(item.productId)
    setShowAddDevice(true)
  }
  // 设备提交
  const onDeviceSubmit = (value: any) => {
    const temp = conditionTemplate?.activeProductList
    setActiveProductList?.((pre) => {
      return [...pre, ...generateNewProduct(pre, value, temp)]
    })
  }
  return (
    <>
      <div className={styles['execute-model']}>
        {activeProductList.length > 0 && (
          <div className={styles.device}>
            <h3 className={styles.title}>{mode === 'scene' ? '设备' : '产品'}</h3>
            {mode === 'scene'
              ? deviceTree.map((item) => (
                  <div key={item.key} className={styles.tree}>
                    <Tree
                      treeData={[item]}
                      onAddCondition={onAddCondition}
                      onDeleteNode={onDeleteDevice}
                      onDeleteCondition={onDeleteCondition}
                    />
                    <Button type="primary" icon="associate" onClick={() => onAddDevice(item)}>
                      关联设备
                    </Button>
                  </div>
                ))
              : productTree.map((item) => (
                  <div key={item.key} className={styles.tree}>
                    <Tree
                      treeData={[item]}
                      onAddCondition={onAddCondition}
                      onDeleteNode={onDeleteDevice}
                      onDeleteCondition={onDeleteCondition}
                    />
                  </div>
                ))}
          </div>
        )}
        {activeProductList.length > 0 && workOrderList.length > 0 && (
          <div className={styles.divider} />
        )}
        {workOrderList.length > 0 && (
          <div className={styles.order}>
            <h3 className={styles.title}>发送工单</h3>
            <div className={styles['order-tags']}>
              <span className={styles.tag}>设备告警工单</span>
              <Icon name="delete" color="#2878ff" onClick={onDeleteAllWorkOrder} />
            </div>
            <Table
              rowKey="key"
              columns={workOrderColumns}
              dataSource={workOrderSource}
              pagination={false}
            />
          </div>
        )}
        {workOrderList.length > 0 && messageList.length > 0 && <div className={styles.divider} />}
        {messageList.length > 0 && (
          <div className={styles.message}>
            <h3 className={styles.title}>消息通知</h3>
            <div className={styles['message-tags']}>
              <span className={styles.tag}>设备告警</span>
              <Icon name="delete" color="#2878ff" onClick={onDeleteAllMessage} />
            </div>
            <Table rowKey="key" columns={msgColumns} dataSource={msgSource} pagination={false} />
          </div>
        )}
        {messageList.length > 0 && reservePlanList.length > 0 && <div className={styles.divider} />}
        {reservePlanList.length > 0 && (
          <div className={styles.order}>
            <h3 className={styles.title}>应急预案</h3>
            <div className={styles['order-tags']}>
              <span className={styles.tag}>设备告警</span>
              <Icon name="delete" color="#2878ff" onClick={onDeleteAllReservePlan} />
            </div>
            <Table
              rowKey="key"
              columns={reservePlanColumns}
              dataSource={reservePlanSource}
              pagination={false}
            />
          </div>
        )}
      </div>
      <Condition
        form={conditionForm}
        visible={showCondition}
        type="execute"
        productCode={productCode}
        onCancel={() => setShowCondition(false)}
        onSubmit={onSubmitCondition}
      />
      <DeviceList
        visible={showAddDevice}
        onCancel={() => setShowAddDevice(false)}
        byProduct={true}
        productId={productId}
        onSubmit={onDeviceSubmit}
      />
      <WorkOrder
        form={workOrderForm}
        visible={showOrder}
        onCancel={() => setShowOrder(false)}
        onSubmit={onEditWorkOrder}
      />
      <MessageForm
        form={msgForm}
        visible={showMsg}
        onCancel={() => setShowMsg(false)}
        onFinish={onEditMessage}
        mode={mode}
      />
      <PlanForm
        form={planForm}
        visible={showPlan}
        onCancel={() => setShowPlan(false)}
        onSubmit={onEditReservePlan}
      />
      {contextHolder}
    </>
  )
}
export default ExecuteModel
