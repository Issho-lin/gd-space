/*
 * @Author: linqibin
 * @Date: 2023-04-19 10:13:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 16:32:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Table } from '@/components'
import { useContext, useMemo } from 'react'
import Tree from './tree'
import { OrderColumns, MsgColumns, ReservePlanColumns } from '../const'
import styles from './execute.module.less'
import { ExecuteCtx } from './context'
import { ModeContext } from '../index'
import { generateProductTree, generateDeviceTree } from './generate'

const ExecuteModel: React.FC = () => {
  const { mode } = useContext(ModeContext)

  const { activeProductList, workOrderList, messageList, reservePlanList } = useContext(ExecuteCtx)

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

  // 工单表格
  const workOrderSource = useMemo(() => {
    return workOrderList.map((item, index) => ({
      ...item,
      key: index,
    }))
  }, [workOrderList])
  // 消息表格
  const msgSource = useMemo(() => {
    return messageList.map((item, index) => ({
      ...item,
      key: index,
    }))
  }, [messageList])
  const msgColumns = useMemo(() => {
    return [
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
    ]
  }, [mode])
  // 预案表格
  // 预案表格
  const reservePlanSource = useMemo(() => {
    return reservePlanList.map((item, index) => ({
      ...item,
      key: index,
    }))
  }, [reservePlanList])
  return (
    <>
      <div className={styles['execute-model']}>
        {activeProductList.length > 0 && (
          <div className={styles.device}>
            <h3 className={styles.title}>{mode === 'scene' ? '设备' : '产品'}</h3>
            {(mode === 'scene' ? deviceTree : productTree)?.map((item) => (
              <div key={item.key} className={styles.tree}>
                <Tree treeData={[item]} />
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
            </div>
            <Table
              rowKey="key"
              columns={OrderColumns}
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
            </div>
            <Table rowKey="key" columns={msgColumns} dataSource={msgSource} pagination={false} />
          </div>
        )}
        {messageList.length > 0 && reservePlanList.length > 0 && <div className={styles.divider} />}
        {reservePlanList.length > 0 && (
          <div className={styles.message}>
            <h3 className={styles.title}>应急预案</h3>
            <div className={styles['message-tags']}>
              <span className={styles.tag}>设备告警</span>
            </div>
            <Table
              rowKey="key"
              columns={ReservePlanColumns}
              dataSource={reservePlanSource}
              pagination={false}
            />
          </div>
        )}
      </div>
    </>
  )
}
export default ExecuteModel
