/*
 * @Author: linqibin
 * @Date: 2023-04-18 16:54:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 15:49:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Icon, Modal } from '@/components'
import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react'
import Tree from './tree'
import Condition from './condition'
import { TriggerCtx } from './context'
import styles from './trigger.module.less'
import { Weekdays, generateNewProduct } from '../const'
import { Form } from 'antd'
import { ModeContext } from '../index'
import { generateProductTree, generateDeviceTree, generateConditionTags } from './generate'
import { getUUID } from '@/utils/tool'
import { DeviceList } from '../device'
// import * as cronjsMatcher from '@datasert/cronjs-matcher'
// import dayjs from 'dayjs'

// const parseRunTime = (cronExp: string) => {
//   console.time()
//   const times = cronjsMatcher.getFutureMatches(cronExp, {
//     matchCount: 10,
//     timezone: 'Asia/Shanghai',
//     hasSeconds: true,
//   })
//   console.log(times)
//   console.timeEnd()
//   return times.map((item) => dayjs(item).format('YYYY-MM-DD HH:mm:ss'))
// }

const TriggerModel: React.FC = () => {
  const { mode, conditionTemplate } = useContext(ModeContext)
  const { triggerTimeList, setTriggerTimeList, triggerProductList, setTriggerProductList } =
    useContext(TriggerCtx)
  // 产品code
  const [productCode, setProductCode] = useState<string>()

  // 场景模板-构建产品树
  const productTree = useMemo(() => {
    if (mode === 'scene') {
      return []
    }
    return generateProductTree(triggerProductList)
  }, [mode, triggerProductList])

  // 场景管理-构建设备树
  const deviceTree = useMemo(() => {
    if (mode === 'template') {
      return []
    }
    return generateDeviceTree(triggerProductList)
  }, [mode, triggerProductList])

  useEffect(() => {
    console.log(productTree)
  }, [productTree])

  // 配置条件表单对象
  const [conditionForm] = Form.useForm()
  // 配置条件弹窗标记
  const [showCondition, setShowCondition] = useState(false)
  // 设备/产品节点key
  const [nodeKey, setNodeKey] = useState<React.Key>()
  // 点击添加配置条件
  const onAddCondition = useCallback((node) => {
    // console.log(node)
    setShowCondition(true)
    setNodeKey(node.key)
    setProductCode(node.productCode)
  }, [])
  // 删除配置条件
  const onDeleteCondition = useCallback(
    (node, condition) => {
      if (mode === 'template') {
        setTriggerProductList?.((pre) => {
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
      setTriggerProductList?.((pre) => {
        const cur = pre.find((item) => item.devId === node.key)
        if (!cur) {
          return pre
        }
        cur[condition.type] = cur[condition.type]?.filter((c: any) => c.id !== condition.id)
        cur.conditionTags = cur.conditionTags?.filter((c) => c.id !== condition.id)
        return [...pre]
      })
    },
    [mode, setTriggerProductList],
  )
  // 提交配置条件，处理设备数据，插入eventsList，attributeList
  const onSubmitCondition = (name: string, value: any) => {
    setShowCondition(false)
    if (mode === 'template') {
      setTriggerProductList?.((pre) => {
        const cur = pre.find((item) => item.productId === nodeKey)
        if (!cur) {
          return pre
        }
        const uuid = getUUID()
        console.log(name)
        if (name === 'statusTrigger') {
          cur[name] = [{ ...value, id: uuid }]
          // @ts-ignore
          const tag = cur.conditionTags?.find((t) => t.type === name)
          if (tag) {
            tag.content = generateConditionTags(name, value, uuid)?.[0]?.content
          } else {
            cur.conditionTags = [
              ...(cur.conditionTags ?? []),
              ...generateConditionTags(name, value, uuid),
            ]
          }
          console.log(cur.conditionTags)
        } else {
          cur[name] = [...(cur[name] ?? []), { ...value, id: uuid }]
          cur.conditionTags = [
            ...(cur.conditionTags ?? []),
            ...generateConditionTags(name, value, uuid),
          ]
        }

        return [...pre]
      })
      return
    }
    // 场景设备
    setTriggerProductList?.((pre) => {
      const cur = pre.find((item) => item.devId === nodeKey)
      console.log(nodeKey, cur)
      if (!cur) {
        return pre
      }
      const uuid = getUUID()
      if (name === 'statusTrigger') {
        cur[name] = [{ ...value, id: uuid }]
        // @ts-ignore
        const tag = cur.conditionTags?.find((t) => t.type === name)
        if (tag) {
          tag.content = generateConditionTags(name, value, uuid)?.[0]?.content
        } else {
          cur.conditionTags = [
            ...(cur.conditionTags ?? []),
            ...generateConditionTags(name, value, uuid),
          ]
        }
        console.log(cur.conditionTags)
      } else {
        cur[name] = [...(cur[name] ?? []), { ...value, id: uuid }]
        cur.conditionTags = [
          ...(cur.conditionTags ?? []),
          ...generateConditionTags(name, value, uuid),
        ]
      }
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
          setTriggerProductList?.((pre) => {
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
            // 设备，删掉设备信息，保留产品信息，可以通过产品继续关联设备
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
    [modal, mode, setTriggerProductList],
  )
  // 时间标签格式化
  const timeTagFormat = useCallback((time: (typeof triggerTimeList)[0]) => {
    return time.timeType === 1
      ? '每天'
      : time.timeType === 2
      ? time.timeWeek
          ?.split(',')
          .sort((a, b) => +a - +b)
          .map((o) => Weekdays[+o - 1])
          .join(',')
      : `${time.startTime}~${time.endTime}`
  }, [])
  // 删除时间配置
  const onDeleteTime = (idx: number) => {
    setTriggerTimeList?.((pre) => {
      pre.splice(idx, 1)
      return [...pre]
    })
  }
  // 删除所有时间配置
  const onDeleteAllTime = () => {
    modal.confirm({
      title: '删除所有时间配置？',
      centered: true,
      onOk: () => {
        setTriggerTimeList?.([])
      },
    })
  }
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
    const temp = conditionTemplate?.triggerProductList
    setTriggerProductList?.((pre) => {
      return [...pre, ...generateNewProduct(pre, value, temp)]
    })
  }

  // const [runTimes, setRunTimes] = useState<string[]>([])
  // const [showRunTimes, setShowRunTimes] = useState(false)
  // 查看最近10次运行时间
  // const onCheckRunTime = (value: string) => {
  //   setShowRunTimes(true)
  //   const res = parseRunTime(value)
  //   setRunTimes(res)
  // }
  return (
    <>
      <div className={styles['trigger-model']}>
        {triggerProductList.length > 0 && (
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
        {triggerProductList.length > 0 && triggerTimeList.length > 0 && (
          <div className={styles.divider} />
        )}
        {triggerTimeList.length > 0 && (
          <div className={styles.time}>
            <h3 className={styles.title}>
              时间
              <Icon name="delete" color="#2878ff" onClick={onDeleteAllTime} />
            </h3>
            <div className={styles['time-tags']}>
              {/* {triggerTimeList.map((item, idx) => (
                // eslint-disable-next-line react/no-array-index-key
                <span key={idx} className={styles.tag}>
                  {item.triggerTime}
                  <i className={styles['close-tag']} onClick={() => onDeleteTime?.(idx)}>
                    <Icon name="close" size={12} />
                  </i>
                </span>
              ))}
              <a onClick={() => onCheckRunTime(triggerTimeList[0].triggerTime)}>
                查看最近10次运行时间
              </a> */}
              <div className={styles['time-tags']}>
                {triggerTimeList.map((item, idx) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <span key={idx} className={styles.tag}>
                    {item.triggerTime} {timeTagFormat(item)}
                    <i className={styles['close-tag']} onClick={() => onDeleteTime?.(idx)}>
                      <Icon name="close" size={12} />
                    </i>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      <Condition
        form={conditionForm}
        visible={showCondition}
        type="trigger"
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
      {/* <Modal
        title="时间触发器-最近10次运行时间"
        open={showRunTimes}
        onCancel={() => setShowRunTimes(false)}
        footer={null}
      >
        <Input.TextArea rows={10} readOnly value={runTimes.join('\n')} />
      </Modal> */}
      {contextHolder}
    </>
  )
}
export default TriggerModel
