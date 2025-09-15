/*
 * @Author: linqibin
 * @Date: 2023-09-11 16:26:09
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-07 11:53:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Drawer, Form, Icon } from '@/components'
import type { FormInstance } from 'antd'
import { Checkbox, InputNumber, Row, message, Radio } from 'antd'
import styles from './index.module.less'
import { useCallback, useEffect, useState } from 'react'
import { useApi } from '@/hooks'
import Rule from './Rule'
import Upgrade from './upgrade'
import OrgTree from '@/pages/operate/scene/create/orgTree'
import User from '@/pages/operate/scene/create/user'
import { NOTICE_METHOD_OPTIONS } from '../const'

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  projectId?: number
  form: FormInstance
  onSubmit?: (value: any) => void
  confirmLoading?: boolean
}

const CreateRuleConfig: React.FC<IProps> = ({
  visible,
  onCancel,
  projectId,
  form,
  onSubmit,
  confirmLoading,
}) => {
  const { useIoTDeviceApi } = useApi('AlarmRule')
  const { productList, getIotProductList } = useIoTDeviceApi()
  useEffect(() => {
    if (!projectId) return
    getIotProductList({ projectId })
  }, [getIotProductList, projectId])

  const { useRoleApi } = useApi('Role')
  const { fetchRoleAuthRes, authOrg } = useRoleApi()
  // 获取组织机构
  useEffect(() => {
    fetchRoleAuthRes()
  }, [fetchRoleAuthRes])

  // 获取通知对象
  const { useOrgUser } = useApi('Account')
  const { fetchUserByOrgIds, userList } = useOrgUser()

  // 通知对象
  const [allUserList, setAllUserList] = useState<typeof userList>([])
  // const [pushLevelName, setPushLevelName] = useState<string[]>([])
  const [pushLevel, setPushLevel] = useState<number[]>([])
  const [pushLevelName, setPushLevelName] = useState<{ id: number; path: string }[]>([])

  // 切换机构
  const onChangeOrg = useCallback(
    (orgIds: number[], _info: string[], extra: any) => {
      // setPushLevelName(info)
      setPushLevel(orgIds)
      console.log(extra)
      if (extra.checked) {
        const pos = extra.node.pos.split('-')
        const paths: string[] = []
        let orgs = authOrg
        console.log(orgs)
        for (let i = 1; i < pos.length; i++) {
          console.log(+pos[i])
          const cur = orgs[+[pos[i]]]
          paths.push(cur.title)
          orgs = cur.children
        }
        console.log(paths)
        setPushLevelName((pre) => [
          ...pre,
          {
            id: extra.node.key,
            path: paths.join('>'),
          },
        ])
      } else {
        setPushLevelName((pre) => pre.filter((item) => item.id !== extra.node.key))
      }
    },
    [authOrg],
  )

  useEffect(() => {
    ;(async () => {
      if (!pushLevel.length) {
        return
      }
      const data = await fetchUserByOrgIds({ orgIds: pushLevel.join(',') })
      if (!data) {
        return
      }
      setAllUserList(data)
    })()
  }, [fetchUserByOrgIds, pushLevel])

  const [noticeMethod, setNoticeMethod] = useState<string[]>([])

  const onFinish = (values: any) => {
    console.log(values)
    if (!values.alarmRuleList?.length) {
      message.info('请配置触发条件')
      return
    }
    if (values.noticeMethod?.length > 1 && !values.notifyUserList?.length) {
      message.info('请选择通知对象')
      return
    }
    const alarmUpgradeRequestList = values.alarmUpgradeRequestList?.map((item) => ({
      ...item.grade,
    }))
    onSubmit?.({
      ...values,
      alarmRuleList: values.alarmRuleList?.map((item: any) => ({ ...item.rule })),
      noticeMethod: values.noticeMethod?.join(','),
      notifyUserList: values.notifyUserList,
      // pushLevelName: pushLevelName.join(','),
      pushLevel: values.pushLevel?.join(','),
      pushLevelName: JSON.stringify(pushLevelName),
      alarmUpgradeRequestList: alarmUpgradeRequestList?.map((item) => ({
        ...item,
        noticeMethod: item.noticeMethod?.join(','),
        pushLevel: item.pushLevel?.join(','),
        pushLevelName: JSON.stringify(item.pushLevelName),
      })),
    })
  }

  const validator = (_r: any, v: any) => {
    const alarmStrategy = form.getFieldValue('alarmStrategy')
    if (alarmStrategy === 'OR' && !v?.alarmName) {
      return Promise.reject(new Error('请输入规则名称'))
    }

    if (!v?.alarmTriggerType) {
      return Promise.reject(new Error('请选择触发方式'))
    }
    if (!v?.productKey) {
      return Promise.reject(new Error('请选择产品'))
    }
    // if (!v?.did) {
    //   return Promise.reject(new Error('请选择设备'))
    // }
    if (!v?.propertyIdentifier && v?.alarmTriggerType === 'PROPERTY_TRIGGER') {
      return Promise.reject(new Error('请选择属性'))
    }
    if (!v?.propertyIdentifier && v?.alarmTriggerType === 'EVENT_TRIGGER') {
      return Promise.reject(new Error('请选择事件出参'))
    }
    if (v?.alarmTriggerType !== 'OFF' && !v?.operator) {
      return Promise.reject(new Error('请选择对比策略'))
    }
    if (v?.alarmTriggerType !== 'OFF' && !v?.value && v?.value !== 0) {
      return Promise.reject(new Error('请选择/输入对比值'))
    }
    return Promise.resolve()
  }

  const upgradeValidator = (_r: any, v: any) => {
    console.log(v)
    if (!v) {
      return Promise.resolve()
    }
    if (
      !v.silenceTime &&
      v.silenceTime !== 0 &&
      !v.noticeMethod?.length &&
      !v.pushLevel?.length &&
      !v.alarmUpgradeUserRequestList?.length
    ) {
      return Promise.resolve()
    }
    if (!v.silenceTime && v.silenceTime !== 0) {
      return Promise.reject(new Error('请输入告警时间'))
    }
    if (!v.noticeMethod?.length) {
      return Promise.reject(new Error('请选择通知方式'))
    }
    if (!v.pushLevel?.length) {
      return Promise.reject(new Error('请选择推送层级'))
    }
    if (!v.alarmUpgradeUserRequestList?.length) {
      return Promise.reject(new Error('请选择通知人员'))
    }
    return Promise.resolve()
  }

  const [defaultUpgradeLength, setDefaultUpgradeLength] = useState(0)

  useEffect(() => {
    if (visible) {
      setNoticeMethod(form.getFieldValue('noticeMethod'))
      setPushLevel(form.getFieldValue('pushLevel') ?? [])
      setPushLevelName(form.getFieldValue('pushLevelName') ?? [])

      const alarmUpgradeRequestList = form.getFieldValue('alarmUpgradeRequestList')
      if (alarmUpgradeRequestList) {
        setDefaultUpgradeLength(alarmUpgradeRequestList.length)
      }
    }
  }, [form, visible])

  return (
    <Drawer
      open={visible}
      // onCancel={onCancel}
      width={860}
      title="配置告警条件"
      // onOk={() => form.submit()}
      // confirmLoading={confirmLoading}
      onClose={onCancel}
      footer={
        <Row justify="end">
          <ButtonSeries>
            <Button onClick={onCancel}>取消</Button>
            <Button type="primary" loading={confirmLoading} onClick={() => form.submit()}>
              确定
            </Button>
          </ButtonSeries>
        </Row>
      }
    >
      <Form
        form={form}
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        onFinish={onFinish}
        initialValues={{ alarmStrategy: 'AND' }}
      >
        <div>触发条件</div>
        <div style={{ marginBottom: 16 }}>满足触发条件时启动规则，最多设置10条</div>
        <Form.Item
          label="执行限制"
          name="alarmStrategy"
          rules={[{ required: true, message: '请选择执行限制' }]}
        >
          <Radio.Group>
            <Radio value={'OR'}>满足任意条件执行</Radio>
            <Radio value={'AND'}>满足全部条件执行</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.List name="alarmRuleList" initialValue={[{}]}>
          {(fields, { add, remove }) => {
            return (
              <>
                {fields.map(({ key, name, ...rest }, index) => (
                  <div key={key} className={styles.card}>
                    <Row justify="space-between" style={{ marginBottom: 20 }}>
                      <span>启动规则{index + 1}</span>
                      <a>
                        <Icon name="delete" onClick={() => remove(name)} />
                      </a>
                    </Row>
                    <Form.Item {...rest} key={key} name={[name, 'rule']} rules={[{ validator }]}>
                      <Rule productList={productList} projectId={projectId} visible={visible} />
                    </Form.Item>
                  </div>
                ))}
                <Row style={{ marginBottom: 20 }}>
                  <Button
                    icon="add"
                    type="primary"
                    onClick={() => add()}
                    disabled={fields.length === 10}
                  >
                    添加
                  </Button>
                </Row>
              </>
            )
          }}
        </Form.List>
        <div>静默时间（分）</div>
        <div>
          若已配置静默时间，则告警规则触发告警后，在设定的时间范围内将不再重复生成告警和通知。超出设定时间告警仍未恢复，则会再次触发告警。
        </div>
        <Form.Item name="silenceTime" rules={[{ required: true, message: '请输入静默时间' }]}>
          <InputNumber
            style={{ width: '100%', marginTop: 10 }}
            min={0}
            placeholder="请输入静默时间"
          />
        </Form.Item>
        <div>通知方式</div>
        <div>满足触发条件后所进行的告警通知方式，告警列表中可查看所有告警记录</div>
        <Form.Item
          name="noticeMethod"
          initialValue={['1']}
          rules={[{ required: true, message: '请选择通知方式' }]}
        >
          <Checkbox.Group onChange={setNoticeMethod as any}>
            {NOTICE_METHOD_OPTIONS.map((item) => (
              <Checkbox key={item.value} value={item.value} disabled={item.value === '1'}>
                {item.label}
              </Checkbox>
            ))}
          </Checkbox.Group>
        </Form.Item>
        {noticeMethod.length > 1 && (
          <div className={styles.bgc}>
            <Form.Item
              label="推送层级"
              name="pushLevel"
              rules={[{ required: true, message: '请选择推送层级' }]}
            >
              <OrgTree treeData={authOrg} onChange={onChangeOrg} />
            </Form.Item>
            <Form.Item
              label="通知人员"
              name="notifyUserList"
              required
              // fieldKey={[fieldKey, 'messageUserList']}
            >
              <User data={allUserList} />
            </Form.Item>
          </div>
        )}
        <Form.List name="alarmUpgradeRequestList" initialValue={[{}]}>
          {(fields, { add, remove }) => {
            return (
              <>
                {fields.map(({ key, name, ...rest }, index) => (
                  <div key={key} className={styles.card}>
                    <Row justify="space-between" style={{ marginBottom: 20 }}>
                      <span>通知升级{index + 1}</span>
                      {index >= defaultUpgradeLength && (
                        <a>
                          <Icon name="delete" onClick={() => remove(name)} />
                        </a>
                      )}
                    </Row>
                    <Form.Item
                      {...rest}
                      key={key}
                      name={[name, 'grade']}
                      rules={[{ validator: upgradeValidator }]}
                    >
                      <Upgrade authOrg={authOrg} />
                    </Form.Item>
                  </div>
                ))}
                <Row style={{ marginBottom: 20 }}>
                  <Button
                    icon="add"
                    type="primary"
                    onClick={() => add()}
                    disabled={fields.length === 10}
                  >
                    添加
                  </Button>
                </Row>
              </>
            )
          }}
        </Form.List>
      </Form>
    </Drawer>
  )
}
export default CreateRuleConfig
