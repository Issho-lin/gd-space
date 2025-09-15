/*
 * @Author: liuyue
 * @Date: 2023-04-18 17:01:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:52:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Icon, Modal, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Checkbox, Col, Input, Radio, Row } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import styles from './message.module.less'
import OrgTree from './orgTree'
import User from './user'
import { PushRule } from './order'
import { useApi } from '@/hooks'
import type { IECTX } from './model/context'
import { DisplayMethod, NotifyMethod, NotifyTerminal } from './const'

interface IP {
  visible: boolean
  form: FormInstanceType
  mode: 'scene' | 'template'
  onCancel?: () => void
  onFinish?: (values: IECTX['messageList'][]) => void
}

const Message: React.FC<IP> = ({ visible, form, onCancel, onFinish, mode }) => {
  const { useRoleApi } = useApi('Role')
  const { fetchRoleAuthRes, authOrg } = useRoleApi()
  // 获取组织机构
  useEffect(() => {
    fetchRoleAuthRes()
  }, [fetchRoleAuthRes])

  const { useWorkOrderOptApi } = useApi('Work')
  const {
    fetchWorkOrderTypeOpt,
    workOrderTypeOpt,
    fetchWorkOrderTemplateOpt,
    workOrderTemplateOpt,
  } = useWorkOrderOptApi()
  // 消息类型编码
  const [msgTypeCode, setMsgTypeCode] = useState()
  // 获取消息类型
  useEffect(() => {
    fetchWorkOrderTypeOpt({
      businessType: 2,
    })
  }, [fetchWorkOrderTypeOpt])
  // 消息模板
  useEffect(() => {
    if (!msgTypeCode) {
      return
    }
    fetchWorkOrderTemplateOpt({
      businessType: 2,
      typeCode: msgTypeCode,
    })
  }, [fetchWorkOrderTemplateOpt, msgTypeCode])
  // 选择工单模板
  const onChangeTemplate = (_v: number, opt: any, index: number) => {
    const { extra } = opt
    if (!extra) {
      return
    }
    const rules = form.getFieldValue('rules')
    if (!Array.isArray(rules) || rules.length - 1 < index) {
      return
    }
    rules[index].notifyContent = extra.tempContent
    rules[index].notifyDescription = extra.tempDescription
    form?.setFieldsValue({ rules })
  }

  // 获取通知对象
  const { useOrgUser } = useApi('Account')
  const { fetchUserByOrgIds, userList } = useOrgUser()
  // 通知对象
  const [allUserList, setAllUserList] = useState<Record<number, typeof userList>>({})
  // 机构名称
  const [orgNames, setOrgNames] = useState<string[][]>([])
  // 切换机构
  const onChangeOrg = useCallback(
    async (orgIds: number[], info: string[], key: number, idx: number) => {
      console.log(key)
      setOrgNames((pre) => {
        pre[idx] = info
        return pre
      })
      if (mode === 'template') {
        return
      }
      if (!orgIds.length) {
        return
      }
      const data = await fetchUserByOrgIds({ orgIds: orgIds.join(',') })
      if (!data) {
        return
      }
      setAllUserList((pre) => ({
        ...pre,
        [key]: data,
      }))
    },
    [fetchUserByOrgIds, mode],
  )
  // 关闭弹窗，重置表单
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    } else {
      // 获取默认的机构及通知对象
      const rules = form.getFieldValue('rules')
      if (!rules?.length) {
        return
      }
      rules.forEach((item: any, idx: number) => {
        const { pushLevel, pushLevelName } = item
        if (!pushLevel || !pushLevelName) {
          return
        }
        onChangeOrg(pushLevel ?? [], pushLevelName ?? [], idx, idx)
      })
    }
  }, [form, onChangeOrg, visible])

  // 表单提交
  const onSubmit = (value: any) => {
    // console.log(value, mode)
    onFinish?.(
      value.rules.map((item: any, idx: number) => ({
        schemeName: value.schemeName,
        ruleName: item.ruleName,
        notifyContent: item.notifyContent,
        notifyDescription: item.notifyDescription,
        notifyMethod: item.notifyMethod /** 通知方式 1默认;2自定义 */,
        displayMethod: item.displayMethod,
        notifyTerminal: item.notifyTerminal?.join(','),
        pushLevel: item.pushLevel?.join(','),
        pushLevelName: orgNames[idx]?.join(','),
        notifyApp: item.notifyApp?.join(','),
        ...(item.ruleTime ?? {}),
        ruleTime: undefined,
        ...(mode === 'template'
          ? {}
          : {
              messageUserList: item.messageUserList,
            }),
      })),
    )
  }

  return (
    <Modal
      title="消息通知"
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      width={760}
      className="messageModel"
    >
      <Form
        form={form}
        onFinish={onSubmit}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 15 } }}
      >
        <Form.Item label="设置消息通知方案" name="schemeName" rules={[{ required: true }]}>
          <Input placeholder="请输入消息通知方案名称" maxLength={50} />
        </Form.Item>
        <Form.List name="rules" initialValue={[{}]}>
          {(fields, { add, remove }) => {
            return (
              <>
                {fields.map(({ key, name, ...restField }, index) => (
                  <div key={key} className={styles.main}>
                    <div className={styles.title}>
                      事件通知规则
                      {fields.length > 1 && (
                        <Icon name="delete" color="#2f73e6" onClick={() => remove(name)} />
                      )}
                    </div>
                    <Form.Item
                      {...restField}
                      label="通知规则名称"
                      name={[name, 'ruleName']}
                      rules={[{ required: true }]}
                      // fieldKey={[fieldKey, 'ruleName']}
                    >
                      <Input placeholder="请输入通知规则名称" maxLength={50} />
                    </Form.Item>
                    <Form.Item
                      {...restField}
                      name={[name, 'ruleTime']}
                      label="推送规则"
                      // fieldKey={[fieldKey, 'ruleTime']}
                    >
                      <PushRule />
                    </Form.Item>
                    <Form.Item
                      {...restField}
                      name={[name, 'notifyMethod']}
                      label="通知方式"
                      initialValue={1}
                      // fieldKey={[fieldKey, 'ruleTime']}
                    >
                      <Radio.Group style={{ marginLeft: 10 }}>
                        {NotifyMethod.map((item) => (
                          <Radio key={item.value} value={item.value}>
                            {item.label}
                          </Radio>
                        ))}
                      </Radio.Group>
                    </Form.Item>
                    <Form.Item label="通知模板" className="worke-order-item">
                      <Form.Item
                        {...restField}
                        label=""
                        name={[name, 'workOrderType']}
                        // fieldKey={[fieldKey, 'workOrderType']}
                        // rules={[{ required: true, message: ' ' }]}
                        style={{ width: 'calc(50% - 5px)' }}
                      >
                        <Select
                          options={workOrderTypeOpt}
                          placeholder={'请选择消息类型'}
                          onChange={setMsgTypeCode}
                        />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        label=""
                        name={[name, 'workOrderTemplate']}
                        // fieldKey={[fieldKey, 'workOrderTemplate']}
                        // rules={[{ required: true, message: ' ' }]}
                        style={{ width: 'calc(50% - 5px)', marginLeft: 10 }}
                      >
                        <Select
                          options={workOrderTemplateOpt}
                          placeholder={'请选择通知模板'}
                          onChange={(v, opt) => onChangeTemplate(v, opt, index)}
                        />
                      </Form.Item>
                    </Form.Item>

                    <Form.Item
                      {...restField}
                      label="通知消息"
                      name={[name, 'notifyDescription']}
                      // fieldKey={[fieldKey, 'notifyContent']}
                      rules={[{ required: true }]}
                    >
                      <Input.TextArea rows={4} readOnly />
                    </Form.Item>
                    <Form.Item
                      {...restField}
                      label="通知消息"
                      name={[name, 'notifyContent']}
                      style={{ display: 'none' }}
                    >
                      <Input.TextArea rows={4} />
                    </Form.Item>
                    <Form.Item label="通知终端" required>
                      <div className={styles.terminal}>
                        <div className={styles.bgc}>
                          <Form.Item
                            {...restField}
                            label=""
                            name={[name, 'notifyTerminal']}
                            // fieldKey={[fieldKey, 'notifyTerminal']}
                            initialValue={[1]}
                          >
                            <Checkbox.Group>
                              <Row>
                                {NotifyTerminal.map((item) => (
                                  <Col span={12} key={item.value}>
                                    <Checkbox value={item.value}>{item.label}</Checkbox>
                                  </Col>
                                ))}
                              </Row>
                            </Checkbox.Group>
                          </Form.Item>
                          <span className={styles.label}>显示方式</span>
                          <Form.Item
                            {...restField}
                            label=""
                            name={[name, 'displayMethod']}
                            // fieldKey={[fieldKey, 'displayMethod']}
                            initialValue={1}
                          >
                            <Radio.Group>
                              {DisplayMethod.map((item) => (
                                <Radio key={item.value} value={item.value}>
                                  {item.label}
                                </Radio>
                              ))}
                            </Radio.Group>
                          </Form.Item>
                          <span className={styles.label}>推送层级</span>
                          <Form.Item
                            {...restField}
                            label=""
                            name={[name, 'pushLevel']}
                            // fieldKey={[fieldKey, 'pushLevel']}
                          >
                            <OrgTree
                              treeData={authOrg}
                              onChange={(keys, info) => onChangeOrg(keys, info, key, index)}
                            />
                          </Form.Item>
                        </div>
                        {mode === 'scene' && (
                          <Form.Item
                            {...restField}
                            label=""
                            name={[name, 'messageUserList']}
                            // fieldKey={[fieldKey, 'messageUserList']}
                          >
                            <User data={allUserList[key] ?? []} />
                          </Form.Item>
                        )}
                      </div>
                    </Form.Item>
                  </div>
                ))}
                <Button type="primary" icon="add" onClick={() => add()} style={{ marginLeft: 0 }}>
                  新增规则
                </Button>
              </>
            )
          }}
        </Form.List>
      </Form>
    </Modal>
  )
}
export default Message
