/*
 * @Author: linqibin
 * @Date: 2023-04-19 10:05:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 11:05:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Icon, Modal } from '@/components'
import { useCallback, useContext, useMemo, useState } from 'react'
import Tree from './tree'
import Condition from './condition'
import styles from './limit.module.less'
import { LimitCtx } from './context'
import { generateNewProduct, Weekdays } from '../const'
import { ModeContext } from '../index'
import { generateProductTree, generateDeviceTree, generateConditionTags } from './generate'
import { getUUID } from '@/utils/tool'
import { DeviceList } from '../device'

const LimitModel: React.FC = () => {
  const { mode, conditionTemplate } = useContext(ModeContext)
  const { limitTimeList, setLimitTimeList, limitProductList, setLimitProductList } =
    useContext(LimitCtx)
  // 产品code
  const [productCode, setProductCode] = useState<string>()
  // 场景模板-构建产品树
  const productTree = useMemo(() => {
    if (mode === 'scene') {
      return []
    }
    return generateProductTree(limitProductList)
  }, [mode, limitProductList])
  // 场景-构建设备树
  const deviceTree = useMemo(() => {
    if (mode === 'template') {
      return []
    }
    return generateDeviceTree(limitProductList)
  }, [limitProductList, mode])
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
        setLimitProductList?.((pre) => {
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
      setLimitProductList?.((pre) => {
        const cur = pre.find((item) => item.devId === node.key)
        if (!cur) {
          return pre
        }
        cur[condition.type] = cur[condition.type]?.filter((c: any) => c.id !== condition.id)
        cur.conditionTags = cur.conditionTags?.filter((c) => c.id !== condition.id)
        return [...pre]
      })
    },
    [mode, setLimitProductList],
  )
  // 提交配置条件，处理设备数据，插入eventsList，attributeList
  const onSubmitCondition = (name: string, value: any) => {
    setShowCondition(false)
    if (mode === 'template') {
      setLimitProductList?.((pre) => {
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
    setLimitProductList?.((pre) => {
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
          setLimitProductList?.((pre) => {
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
    [modal, mode, setLimitProductList],
  )
  // 时间标签格式化
  const timeTagFormat = useCallback((time: typeof limitTimeList[0]) => {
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
    setLimitTimeList?.((pre) => {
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
        setLimitTimeList?.([])
      },
    })
  }
  // 产品id
  const [productId, setProductId] = useState<number>()
  // 关联设备弹窗显示标记
  const [showAddDevice, setShowAddDevice] = useState(false)
  // 关联设备
  const onAddDevice = (item: typeof deviceTree[0]) => {
    setProductId(item.productId)
    setShowAddDevice(true)
  }
  // 设备提交
  const onDeviceSubmit = (value: any) => {
    const temp = conditionTemplate?.limitProductList
    setLimitProductList?.((pre) => {
      return [...pre, ...generateNewProduct(pre, value, temp)]
    })
  }
  return (
    <>
      <div className={styles['limit-model']}>
        {limitProductList.length > 0 && (
          <div className={styles.device}>
            <h3 className={styles.title}>{mode === 'scene' ? '设备' : '产品'}</h3>
            {mode === 'scene'
              ? deviceTree.map((item) => (
                  <div key={item.key} className={styles.tree}>
                    <Tree
                      type="limit"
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
                      type="limit"
                      treeData={[item]}
                      onAddCondition={onAddCondition}
                      onDeleteNode={onDeleteDevice}
                      onDeleteCondition={onDeleteCondition}
                    />
                  </div>
                ))}
          </div>
        )}
        {limitProductList.length > 0 && limitTimeList.length > 0 && (
          <div className={styles.divider} />
        )}
        {limitTimeList.length > 0 && (
          <div className={styles.time}>
            <h3 className={styles.title}>
              时间
              <Icon name="delete" color="#2878ff" onClick={onDeleteAllTime} />
            </h3>
            <div className={styles['time-tags']}>
              {limitTimeList.map((item, idx) => (
                // eslint-disable-next-line react/no-array-index-key
                <span key={idx} className={styles.tag}>
                  {item.limitStartTime}~{item.limitEndTime} {timeTagFormat(item)}
                  <i className={styles['close-tag']} onClick={() => onDeleteTime?.(idx)}>
                    <Icon name="close" size={12} />
                  </i>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
      <Condition
        form={conditionForm}
        visible={showCondition}
        type="limit"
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
      {contextHolder}
    </>
  )
}
export default LimitModel
