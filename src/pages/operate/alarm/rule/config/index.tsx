/*
 * @Author: linqibin
 * @Date: 2023-09-11 14:08:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-07 11:19:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResAlarmConfigPages } from '@/api/operate/alarmRule'
import { Button, Descriptions, Empty, Form, Icon, Loading, SubTitle } from '@/components'
import Layout from '@/layouts/detail'
import React, { useEffect, useState } from 'react'
import {
  ALARM_LEVEL_MAP,
  ALARM_STATUS_MAP,
  AlarmTriggerTypeMap,
  ConditionSymbolMap,
  NOTICE_METHOD_MAP,
} from '../const'
import dayjs from 'dayjs'
import { Row } from 'antd'
import styles from './index.module.less'
import CreateRule from '../create'
import ConfigRule from './create'
import { useApi, useLocation } from '@/hooks'
import { isJSON } from '@/utils/tool'

const AlarmRuleConfig: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const location = useLocation()

  const { useAlarmConfigApi, useAlarmRuleApi } = useApi('AlarmRule')
  const { updateAlarmConfig } = useAlarmConfigApi()
  const { getAlarmRule, alarmRule, saveAlarmRule, loading } = useAlarmRuleApi()

  const [state, setState] = useState<ResAlarmConfigPages>()

  // useEffect(() => {
  //   if (history.state) {
  //     history.replaceState(history.state, location.pathname)
  //   }
  // }, [location.pathname])

  useEffect(() => {
    setState(history.state?.usr)
  }, [])

  useEffect(() => {
    if (!state?.id) {
      return
    }
    getAlarmRule({
      configId: state.id,
    })
  }, [getAlarmRule, state?.id])

  const [form] = Form.useForm()
  const [visible, setVisible] = useState(false)

  const onEdit = () => {
    setVisible(true)
    form.setFieldsValue(state)
  }

  const onFinish = (values: any) => {
    const project = projectOptions.find((item) => item.value === values.projectId)
    updateAlarmConfig.run(
      {
        ...values,
        projectCode: project?.code,
        projectName: project?.label,
        id: state?.id,
      },
      () => {
        setVisible(false)
        history.replaceState(
          {
            usr: {
              ...state,
              ...values,
            },
          },
          '',
          location.pathname,
        )

        setState((pre) => ({
          ...pre,
          ...values,
        }))

        console.log(history.state)
      },
    )
  }

  const [showConfig, setShowConfig] = useState(false)
  const [configForm] = Form.useForm()

  const onConfig = () => {
    const alarmRuleList = alarmRule?.alarmRuleList?.map((item) => ({
      rule: { ...item },
    }))

    const alarmUpgradeRequestList = alarmRule?.alarmUpgradeRequestList?.map((item) => ({
      grade: {
        ...item,
        noticeMethod: item?.noticeMethod?.split(',') ?? ['1'],
        pushLevel: item?.pushLevel?.split(',')?.map((o) => +o),
        pushLevelName: item?.pushLevelName ? JSON.parse(item.pushLevelName) : [],
      },
    }))

    configForm.setFieldsValue({
      alarmStrategy: alarmRule?.alarmStrategy,
      silenceTime: alarmRule?.silenceTime,
      noticeMethod: alarmRule?.noticeMethod?.split(',') ?? ['1'],
      notifyUserList: alarmRule?.notifyUserList,
      pushLevel: alarmRule?.pushLevel?.split(',')?.map((item) => +item),
      pushLevelName: alarmRule?.pushLevelName ? JSON.parse(alarmRule.pushLevelName) : [],
      alarmRuleList: alarmRuleList?.length ? alarmRuleList : [{}],
      alarmUpgradeRequestList: alarmUpgradeRequestList?.length ? alarmUpgradeRequestList : [{}],
    })
    console.log(
      alarmRule?.alarmUpgradeRequestList?.map((item) => ({
        grade: {
          ...item,
          noticeMethod: item?.noticeMethod?.split(',') ?? ['1'],
          pushLevel: item?.pushLevel?.split(',')?.map((o) => +o),
          pushLevelName: item?.pushLevelName ? JSON.parse(item.pushLevelName) : [],
        },
      })),
    )
    setShowConfig(true)
  }

  const onSubmitConfig = (values: any) => {
    if (!state?.id) {
      return
    }
    saveAlarmRule.run(
      {
        configId: state?.id,
        ...values,
      },
      () => {
        getAlarmRule({
          configId: state.id,
        })
        setShowConfig(false)
      },
    )
  }

  return (
    <Layout title="规则详情">
      <SubTitle style={{ marginTop: 20, marginBottom: 16 }}>
        消息提醒处理&nbsp;&nbsp;{' '}
        <a style={{ fontWeight: 500 }} onClick={onEdit}>
          <Icon name="edit" color="#2f73e6" />
        </a>
      </SubTitle>
      <Descriptions>
        <Descriptions.Item label="启用状态" span={6}>
          <span style={{ color: state?.alarmStatus === 'ALWAYS' ? '#00bc00' : '#d93025' }}>
            {ALARM_STATUS_MAP.get(state?.alarmStatus ?? '')}
          </span>
        </Descriptions.Item>
        <Descriptions.Item label="创建时间" span={6}>
          {dayjs(state?.createTime).format('YYYY-MM-DD HH:mm:ss')}
        </Descriptions.Item>
        <Descriptions.Item label="告警类型" span={6}>
          {/* {ALARM_TYPE_MAP.get(state?.alarmType ?? 0)} */}
          {state?.alarmTypeName}
        </Descriptions.Item>
        <Descriptions.Item label="告警等级" span={6}>
          {ALARM_LEVEL_MAP.get(state?.alarmLevel ?? '')}
        </Descriptions.Item>
        <Descriptions.Item label="规则描述" span={24}>
          {state?.configDesc}
        </Descriptions.Item>
      </Descriptions>
      <Row justify="space-between" align="middle" style={{ marginTop: 40, marginBottom: 16 }}>
        <SubTitle>规则内容</SubTitle>
        <Button type="primary" onClick={onConfig}>
          配置告警条件
        </Button>
      </Row>
      {!!alarmRule?.alarmRuleList?.length ? (
        <div className={styles.table}>
          <div className={styles.title}>
            触发条件 限制：满足{alarmRule.alarmStrategy === 'OR' ? '任意' : '全部'}条件执行
          </div>
          {alarmRule?.alarmRuleList?.map((item, index) => (
            <div key={item.id} className={styles.body}>
              <span
                className={styles.label}
                title={item?.alarmName ? item.alarmName : `条件${index + 1}`}
              >
                {item?.alarmName ? item.alarmName : `条件${index + 1}`}
              </span>
              <span className={styles.value}>
                {AlarmTriggerTypeMap.get(item.alarmTriggerType as any)} | 产品：{item.productName}
                {item.typeName ? ` | 设备类型：${item.typeName} ` : ' '}
                {item.deviceName ? ` | 设备：${item.deviceName} ` : ' '}
                {item.alarmTriggerType !== 'OFF' && (
                  <>
                    | 触发条件：
                    {item.identifierName +
                      ' ' +
                      ConditionSymbolMap.get(item.operator as any) +
                      ' ' +
                      item.valueName}
                  </>
                )}
              </span>
            </div>
          ))}
          {!!alarmRule?.noticeMethod && (
            <>
              <div className={styles.title}>通知</div>

              <div className={styles.body}>
                <span className={styles.label}>通知方式</span>
                <span className={styles.value}>
                  {alarmRule?.noticeMethod
                    .split(',')
                    .map((item) => NOTICE_METHOD_MAP.get(item))
                    .join(' | ')}
                </span>
              </div>
              <div className={styles.body}>
                <span className={styles.label}>推送层级</span>
                <span className={styles.value}>
                  {isJSON(alarmRule?.pushLevelName)
                    ? JSON.parse(alarmRule.pushLevelName)
                        ?.map((item: any) => item.path)
                        ?.join(' | ')
                    : '--'}
                </span>
              </div>
              <div className={styles.body}>
                <span className={styles.label}>通知人员</span>
                <span className={styles.value}>
                  {alarmRule.notifyUserList?.map((item) => item.userName)?.join(' | ') ?? '--'}
                </span>
              </div>
            </>
          )}
          {!!alarmRule?.silenceTime && (
            <>
              <div className={styles.title}>静默时间</div>
              <div className={styles.body}>
                <span className={styles.label}>时间</span>
                <span className={styles.value}>{alarmRule?.silenceTime}分钟</span>
              </div>
            </>
          )}
          {alarmRule?.alarmUpgradeRequestList?.map((item, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <React.Fragment key={index}>
              <div className={styles.title}>
                通知升级{alarmRule.alarmUpgradeRequestList.length > 1 ? index + 1 : ''}
              </div>
              <div className={styles.body}>
                <span className={styles.value}>若告警{item.silenceTime}分钟未处理将</span>
              </div>
              <div className={styles.body}>
                <span className={styles.label}>通知方式</span>
                <span className={styles.value}>
                  {' '}
                  {item?.noticeMethod
                    ?.split(',')
                    .map((o) => NOTICE_METHOD_MAP.get(o))
                    .join(' | ')}
                </span>
              </div>
              <div className={styles.body}>
                <span className={styles.label}>通知层级</span>
                <span className={styles.value}>
                  {isJSON(item?.pushLevelName)
                    ? JSON.parse(item.pushLevelName)
                        ?.map((o: any) => o.path)
                        ?.join(' | ')
                    : '--'}
                </span>
              </div>
              <div className={styles.body}>
                <span className={styles.label}>通知人员</span>
                <span className={styles.value}>
                  {item.alarmUpgradeUserRequestList?.map((o) => o.userName)?.join(' | ') ?? '--'}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>
      ) : (
        <Empty
          description={
            <div className={styles.empty}>
              <div className={styles.empty_title}>尚未添加任何条件</div>
              <div className={styles.empty_desc}>
                点击<a onClick={onConfig}>【配置告警条件】</a>进行规则条件、动作设置
              </div>
            </div>
          }
        />
      )}
      <Loading show={loading} />
      <CreateRule
        form={form}
        visible={visible}
        onCancel={() => setVisible(false)}
        onFinish={onFinish}
        projectOptions={projectOptions}
        confirmLoading={updateAlarmConfig.loading}
      />
      <ConfigRule
        visible={showConfig}
        onCancel={() => setShowConfig(false)}
        projectId={state?.projectId}
        form={configForm}
        onSubmit={onSubmitConfig}
        confirmLoading={saveAlarmRule.loading}
      />
    </Layout>
  )
}
export default AlarmRuleConfig
