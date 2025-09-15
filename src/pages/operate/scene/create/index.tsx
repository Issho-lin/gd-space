/*
 * @Author: linqibin
 * @Date: 2023-04-17 10:00:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 16:26:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { createContext, useEffect, useMemo, useState } from 'react'
import { Button, ButtonSeries, Form, SubTitle } from '@/components'
import MainWithCard from '@/layouts/withCard'
import { message } from 'antd'
import { useNavigate } from 'react-router-dom'
import Title from './title'
import Trigger from './trigger'
import Restrict from './restrict'
import Execute from './execute'
import TriggerModel from './model/trigger'
import LimitModel from './model/limit'
import ExecuteModel from './model/execute'
import type { ITCTX, ILCTX, IECTX } from './model/context'
import { TriggerCtx, LimitCtx, ExecuteCtx } from './model/context'
import { generateCreateParams } from './model/generate'
import { generateNewProduct } from './const'
import styles from './index.module.less'
import type { ConditionTemplate } from '../detail/model/context'
import FormatInput from '@/components/form/formatInput'
import { useLocation } from '@/hooks'

interface IP {
  mode: 'scene' | 'template'
  projectId?: string
  onSubmit?: (value: any) => void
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
  conditionTemplate?: ConditionTemplate
  confirmLoading?: boolean
}

export type Query = {
  projectId?: string
  id?: string
  tempId?: string
}

export const ModeContext = createContext<IP>({ mode: 'template' })

const CreateScene: React.FC<IP> = ({
  mode,
  onSubmit,
  defaultData,
  conditionTemplate,
  confirmLoading,
}) => {
  const navigate = useNavigate()
  const { query } = useLocation<Query>()
  // 触发条件弹窗标记
  const [showTrigger, setShowTrigger] = useState(false)
  // 限制条件弹窗标记
  const [showRestrict, setShowRestrict] = useState(false)
  // 执行动作弹窗标记
  const [showExecute, setShowExecute] = useState(false)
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
  // 提交触发条件
  const onTriggerSubmit = (key: string, value: any) => {
    if (key === 'triggerTimeList') {
      setTriggerTimeList([value])
    } else if (key === 'triggerProductList') {
      const tmp = conditionTemplate?.triggerProductList
      setTriggerProductList((pre) => {
        return [...pre, ...generateNewProduct(pre, value, tmp)]
      })
    }
  }
  // 提交限制条件
  const onRestrictSubmit = (key: string, value: any) => {
    if (key === 'limitTimeList') {
      if (limitTimeList.length >= 5) {
        message.info('单个规则最多设置5个限制条件')
        return
      }
      setLimitTimeList((pre) => [...pre, value])
    } else if (key === 'limitProductList') {
      const tmp = conditionTemplate?.limitProductList
      setLimitProductList((pre) => {
        return [...pre, ...generateNewProduct(pre, value, tmp)]
      })
    }
  }
  // 提交执行动作
  const onExecuteSubmit = (key: string, value: any) => {
    if (key === 'activeProductList') {
      const tmp = conditionTemplate?.activeProductList
      setActiveProductList((pre) => {
        return [...pre, ...generateNewProduct(pre, value, tmp)]
      })
    } else if (key === 'workOrderList') {
      setWorkOrderList((pre) => [...pre, value])
    } else if (key === 'messageList') {
      setMessageList((pre) => [...pre, ...value])
    } else if (key === 'reservePlanList') {
      setReservePlanList((pre) => [...pre, value])
    }
  }
  // 基本信息表单对象
  const [basicForm] = Form.useForm()
  // 保存
  const onSave = (value: any) => {
    if (!triggerProductList.length && !triggerTimeList.length) {
      message.info('请添加触发条件')
      return
    }
    // if (!limitProductList.length && !limitTimeList.length) {
    //   message.info('请添加限制条件')
    //   return
    // }
    if (
      !activeProductList.length &&
      !messageList.length &&
      !workOrderList.length &&
      !reservePlanList.length
    ) {
      message.info('请添加执行动作')
      return
    }

    console.log(triggerProductList)

    onSubmit?.({
      ...value,
      projectId: query.projectId,
      triggerTimeList,
      limitTimeList,
      messageList,
      workOrderList,
      reservePlanList,
      ...generateCreateParams(
        {
          triggerProductList,
          limitProductList,
          activeProductList,
        },
        mode,
      ),
    })
  }
  // 编辑数据回填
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
  // context透传值
  const providerValue = useMemo(() => {
    return {
      mode,
      projectId: query.projectId,
      conditionTemplate,
    }
  }, [conditionTemplate, mode, query.projectId])

  useEffect(() => {
    console.log('triggerProductList', triggerProductList)
    console.log('limitProductList', limitProductList)
    console.log('activeProductList', activeProductList)
  }, [activeProductList, limitProductList, triggerProductList])

  return (
    <ModeContext.Provider value={providerValue}>
      <MainWithCard
        noGap
        borderRadius={12}
        card={
          <div className={styles.tool}>
            <SubTitle>
              {!defaultData ? '创建' : '编辑'}
              {mode === 'template' ? '场景模板' : '场景'}
            </SubTitle>
            <ButtonSeries>
              <Button onClick={() => navigate(-1)}>取消</Button>
              <Button type="primary" onClick={() => basicForm.submit()} loading={confirmLoading}>
                保存
              </Button>
            </ButtonSeries>
          </div>
        }
        mainClassName={styles.main}
      >
        <div className={styles.content}>
          <Title name="基本信息" />
          <Form
            form={basicForm}
            layoutMode="inline"
            layout={{ labelCol: { span: 10 }, wrapperCol: { span: 14 } }}
            width={1000}
            className={styles.form}
            onFinish={onSave}
          >
            {mode === 'template' ? (
              <Form.Item label="场景模板名称" name="tempName" rules={[{ required: true }]}>
                <FormatInput
                  placeholder="输入场景模板名称"
                  maxLength={50}
                  width={312}
                  form={basicForm as any}
                  name="tempName"
                />
              </Form.Item>
            ) : (
              <Form.Item label="场景名称" name="sceneName" rules={[{ required: true }]}>
                <FormatInput
                  placeholder="输入场景名称"
                  maxLength={50}
                  width={312}
                  form={basicForm as any}
                  name="sceneName"
                />
              </Form.Item>
            )}
            <Form.Item label="场景说明" name="sceneDesc" rules={[{ required: true }]}>
              <FormatInput
                placeholder="输入场景说明"
                maxLength={200}
                width={312}
                form={basicForm as any}
                name="sceneDesc"
              />
            </Form.Item>
          </Form>
          <Title
            required
            name="触发条件"
            desc="配置触发条件，有多个触发条件时，只要其中一个条件满足，即可触发"
          >
            {(triggerProductList.length > 0 || triggerTimeList.length > 0) && (
              <Button type="primary" icon="add" onClick={() => setShowTrigger(true)}>
                添加触发条件
              </Button>
            )}
          </Title>
          {triggerProductList.length > 0 || triggerTimeList.length > 0 ? (
            <TriggerCtx.Provider
              value={{
                triggerProductList,
                triggerTimeList,
                setTriggerProductList,
                setTriggerTimeList,
              }}
            >
              <TriggerModel />
            </TriggerCtx.Provider>
          ) : (
            <div className={styles.empty}>
              <Button type="primary" icon="add" size="large" onClick={() => setShowTrigger(true)}>
                添加触发条件
              </Button>
            </div>
          )}
          <Title
            name="限制条件"
            desc="配置限制条件，任意一个触发条件与全部的限制条件同时发生时，才能触发"
          >
            {(limitProductList.length > 0 || limitTimeList.length > 0) && (
              <Button type="primary" icon="add" onClick={() => setShowRestrict(true)}>
                添加限制条件
              </Button>
            )}
          </Title>
          {limitProductList.length > 0 || limitTimeList.length > 0 ? (
            <LimitCtx.Provider
              value={{ limitProductList, limitTimeList, setLimitProductList, setLimitTimeList }}
            >
              <LimitModel />
            </LimitCtx.Provider>
          ) : (
            <div className={styles.empty}>
              <Button type="primary" icon="add" size="large" onClick={() => setShowRestrict(true)}>
                添加限制条件
              </Button>
            </div>
          )}
          <Title required name="执行动作" desc=" 配置执行的动作，例如：打开客厅空调">
            {(activeProductList.length > 0 ||
              workOrderList.length > 0 ||
              messageList.length > 0 ||
              reservePlanList.length > 0) && (
              <Button type="primary" icon="add" onClick={() => setShowExecute(true)}>
                添加执行动作
              </Button>
            )}
          </Title>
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
                setActiveProductList,
                setMessageList,
                setWorkOrderList,
                setReservePlanList,
              }}
            >
              <ExecuteModel />
            </ExecuteCtx.Provider>
          ) : (
            <div className={styles.empty}>
              <Button type="primary" icon="add" size="large" onClick={() => setShowExecute(true)}>
                添加执行动作
              </Button>
            </div>
          )}
        </div>
        <Trigger
          visible={showTrigger}
          onCancel={() => setShowTrigger(false)}
          onSubmit={onTriggerSubmit}
        />
        <Restrict
          visible={showRestrict}
          onCancel={() => setShowRestrict(false)}
          onSubmit={onRestrictSubmit}
        />
        <Execute
          visible={showExecute}
          onCancel={() => setShowExecute(false)}
          onSubmit={onExecuteSubmit}
          placeData={triggerProductList}
        />
      </MainWithCard>
    </ModeContext.Provider>
  )
}

export default CreateScene
