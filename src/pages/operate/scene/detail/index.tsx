/*
 * @Author: linqibin
 * @Date: 2023-04-17 10:00:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 17:52:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { createContext, useEffect, useState } from 'react'
import { Back, Empty, Form, SubTitle } from '@/components'
import MainWithCard from '@/layouts/withCard'
import Title from './title'
import TriggerModel from './model/trigger'
import LimitModel from './model/limit'
import ExecuteModel from './model/execute'
import type { ITCTX, ILCTX, IECTX } from './model/context'
import { TriggerCtx, LimitCtx, ExecuteCtx } from './model/context'
import styles from './index.module.less'

interface IP {
  mode: 'scene' | 'template'
  projectId?: string
  defaultData?: {
    tempName?: string
    sceneName?: string
    sceneDesc?: string
    triggerProductList: ITCTX['triggerProductList']
    triggerTimeList: ITCTX['triggerTimeList']
    limitProductList: ILCTX['limitProductList']
    limitTimeList: ILCTX['limitTimeList']
    activeProductList: IECTX['activeProductList']
    workOrderList: IECTX['workOrderList']
    messageList: IECTX['messageList']
    reservePlanList: IECTX['reservePlanList']
  }
}

export type Query = {
  projectId?: string
  id?: string
  tempId?: string
}

const Text: React.FC<{ value?: string }> = ({ value }) => {
  return <span className={styles['form-text']}>{value}</span>
}

export const ModeContext = createContext<IP>({ mode: 'template' })

const SceneDetail: React.FC<IP> = ({ mode, defaultData }) => {
  // 触发条件-设备
  const [triggerProductList, setTriggerProductList] = useState<ITCTX['triggerProductList']>([])
  // 触发条件-时间
  const [triggerTimeList, setTriggerTimeList] = useState<ITCTX['triggerTimeList']>([])
  // 限制条件-设备
  const [limitProductList, setLimitProductList] = useState<ILCTX['limitProductList']>([])
  // 限制条件
  const [limitTimeList, setLimitTimeList] = useState<ILCTX['limitTimeList']>([])
  // 执行动作-设备
  const [activeProductList, setActiveProductList] = useState<IECTX['activeProductList']>([])
  // 执行动作-工单
  const [workOrderList, setWorkOrderList] = useState<IECTX['workOrderList']>([])
  // 执行动作-消息通知
  const [messageList, setMessageList] = useState<IECTX['messageList']>([])
  // 执行动作-预案配置
  const [reservePlanList, setReservePlanList] = useState<IECTX['reservePlanList']>([])

  // 基本信息表单对象
  const [basicForm] = Form.useForm()

  useEffect(() => {
    if (!defaultData) {
      return
    }
    basicForm.setFieldsValue({
      tempName: defaultData.tempName,
      sceneName: defaultData.sceneName,
      sceneDesc: defaultData.sceneDesc,
    })
    setTriggerProductList(defaultData.triggerProductList)
    setTriggerTimeList(defaultData.triggerTimeList)
    setLimitProductList(defaultData.limitProductList)
    setLimitTimeList(defaultData.limitTimeList)
    setActiveProductList(defaultData.activeProductList)
    setMessageList(defaultData.messageList)
    setWorkOrderList(defaultData.workOrderList)
    setReservePlanList(defaultData.reservePlanList)
  }, [basicForm, defaultData])
  return (
    <ModeContext.Provider value={{ mode }}>
      <MainWithCard
        noGap
        borderRadius={12}
        card={
          <div className={styles.tool}>
            <SubTitle>查看{mode === 'scene' ? '场景' : '场景模板'}</SubTitle>
            <Back text="返回" dir="rtl" />
          </div>
        }
        mainClassName={styles.main}
      >
        <div className={styles.content}>
          <Title name="基本信息" />
          <Form
            form={basicForm}
            layout={{ labelCol: { span: 3 }, wrapperCol: { span: 21 } }}
            width={1000}
            className={styles.form}
          >
            {mode === 'template' ? (
              <Form.Item label="场景模板名称" name="tempName" rules={[{ required: true }]}>
                <Text />
              </Form.Item>
            ) : (
              <Form.Item label="场景名称" name="sceneName" rules={[{ required: true }]}>
                <Text />
              </Form.Item>
            )}
            <Form.Item label="场景说明" name="sceneDesc" rules={[{ required: true }]}>
              <Text />
            </Form.Item>
          </Form>
          <Title
            name="触发条件"
            desc="配置触发条件，有多个触发条件时，只要其中一个条件满足，即可触发"
          />
          {triggerProductList.length > 0 || triggerTimeList.length > 0 ? (
            <TriggerCtx.Provider
              value={{
                triggerProductList,
                triggerTimeList,
              }}
            >
              <TriggerModel />
            </TriggerCtx.Provider>
          ) : (
            <div className={styles.empty}>
              <Empty />
            </div>
          )}
          <Title
            name="限制条件"
            desc="配置限制条件，任意一个触发条件与全部的限制条件同时发生时，才能触发"
          />
          {limitProductList.length > 0 || limitTimeList.length > 0 ? (
            <LimitCtx.Provider value={{ limitProductList, limitTimeList }}>
              <LimitModel />
            </LimitCtx.Provider>
          ) : (
            <div className={styles.empty}>
              <Empty />
            </div>
          )}
          <Title name="执行动作" desc=" 配置执行的动作，例如：打开客厅空调" />
          {activeProductList.length > 0 ||
          workOrderList.length > 0 ||
          messageList.length > 0 ||
          reservePlanList.length > 0 ? (
            <ExecuteCtx.Provider
              value={{
                activeProductList,
                workOrderList,
                messageList,
                reservePlanList,
              }}
            >
              <ExecuteModel />
            </ExecuteCtx.Provider>
          ) : (
            <div className={styles.empty}>
              <Empty />
            </div>
          )}
        </div>
      </MainWithCard>
    </ModeContext.Provider>
  )
}

export default SceneDetail
