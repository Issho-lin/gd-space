import { Icon, Select, Text } from '@components'
import styles from './index.module.less'
import {
  Col,
  Row,
  type FormListFieldData,
  Form,
  Checkbox,
  TreeSelect,
  Radio,
  type FormInstance,
} from 'antd'
import {
  ALARM_GRADE_OPTIONS,
  EXCUTE_TYPE,
  EXCUTE_TYPE_OPTIONS,
  NOTICE_METHOD,
  NOTICE_METHOD_OPTIONS,
  WORK_ORDER_TYPE_CODE_OPTIONS,
} from './const'
import { useApi } from '@hooks'
import { useEffect, useMemo } from 'react'
import type { DataNode } from 'antd/lib/tree'
import Device from './device'
import Condition from './condition'
interface IProps {
  title: string
  projectId: number
  form: FormInstance
  field: FormListFieldData
  onRemove: () => void
  orgList: any[]
  productTree?: DataNode[]
}

const ExcuteField: React.FC<IProps> = ({
  title,
  projectId,
  form,
  field: { key, name, ...restField },
  onRemove,
  orgList,
  productTree,
}) => {
  // 获取通知对象
  const { useOrgUser } = useApi('Account')
  const { fetchUserByOrgIds, userList } = useOrgUser()

  const excuteType = Form.useWatch(['excute', name, 'excuteType'])
  const pushLevel = Form.useWatch(['excute', name, 'pushLevel'])
  const notifyUserIdList = Form.useWatch(['excute', name, 'notifyUserIdList'])
  const generateWorkOrder = Form.useWatch(['excute', name, 'generateWorkOrder'])

  useEffect(() => {
    if (!pushLevel?.length) {
      return
    }
    fetchUserByOrgIds({ orgIds: pushLevel.map((item) => item.value).join(',') })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pushLevel])

  const userOptions = useMemo(() => {
    if (!userList?.length) {
      return []
    }
    return [
      {
        title: '全选',
        value: '0',
        key: '0',
        children: userList.map((item) => ({
          title: item.userName,
          value: item.userId,
          key: item.userId,
          extra: item.mobile,
        })),
      },
    ]
  }, [userList])

  const userMap = useMemo(() => {
    const map = new Map()
    userList.forEach((item) => {
      map.set(item.userId, item)
    })
    return map
  }, [userList])

  useEffect(() => {
    if (notifyUserIdList) {
      form.setFieldValue(
        ['excute', name, 'notifyUserList'],
        JSON.stringify(notifyUserIdList.map((userId: number) => userMap.get(userId))),
      )
    } else {
      form.resetFields([['excute', name, 'notifyUserList']])
    }
  }, [form, name, notifyUserIdList, userMap])

  return (
    <div className={styles.fields} key={key}>
      <div className={styles['fields-header']}>
        {title}{' '}
        <a onClick={onRemove}>
          <Icon name="delete" /> 删除
        </a>
      </div>
      <Row className={styles['fields-content']}>
        <Col span={8}>
          <Form.Item
            {...restField}
            name={[name, 'excuteType']}
            rules={[{ required: true }]}
            label="动作类型"
            initialValue={EXCUTE_TYPE.DEVICE}
          >
            <Select options={EXCUTE_TYPE_OPTIONS} />
          </Form.Item>
        </Col>
        {excuteType === EXCUTE_TYPE.DEVICE && (
          <>
            <Device
              field={{ key, name, ...restField }}
              productTree={productTree}
              formListName="excute"
              projectId={projectId}
              form={form}
            />
            <Condition field={{ key, name, ...restField }} formListName="excute" form={form} />
          </>
        )}
        {excuteType === EXCUTE_TYPE.ALARM_NOTICE && (
          <>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'displayMethod']}
                rules={[{ required: true }]}
                label="通知方式"
                initialValue={[NOTICE_METHOD.ALARM_CENTER]}
              >
                <Checkbox.Group options={NOTICE_METHOD_OPTIONS} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'grade']}
                rules={[{ required: true }]}
                label="告警等级"
              >
                <Select options={ALARM_GRADE_OPTIONS} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'pushLevel']}
                rules={[{ required: true }]}
                label="推送层级"
              >
                <TreeSelect
                  treeData={orgList}
                  treeCheckable
                  treeCheckStrictly
                  maxTagCount={1}
                  showSearch
                  treeNodeFilterProp="title"
                  onChange={() => {
                    form.resetFields([['excute', name, 'notifyUserIdList']])
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'notifyUserIdList']}
                rules={[{ required: true }]}
                label="通知人员"
              >
                <TreeSelect
                  treeData={userOptions}
                  treeCheckable
                  showSearch
                  maxTagCount={1}
                  treeNodeFilterProp="title"
                />
              </Form.Item>
            </Col>
            <Col span={0}>
              <Form.Item
                {...restField}
                name={[name, 'notifyUserList']}
                rules={[{ required: true }]}
                label="通知人员"
              >
                <Text />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'generateWorkOrder']}
                rules={[{ required: true }]}
                label="是否生成工单"
                initialValue="YES"
              >
                <Radio.Group>
                  <Radio value="YES">是</Radio>
                  <Radio value="NO">否</Radio>
                </Radio.Group>
              </Form.Item>
            </Col>
            {generateWorkOrder === 'YES' && (
              <>
                <Col span={8}>
                  <Form.Item
                    {...restField}
                    name={[name, 'typeCode']}
                    rules={[{ required: true }]}
                    label="工单类型"
                  >
                    <Select options={WORK_ORDER_TYPE_CODE_OPTIONS} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item
                    {...restField}
                    name={[name, 'autoClearingAlarms']}
                    rules={[{ required: true }]}
                    label="工单完成自动消警"
                  >
                    <Radio.Group>
                      <Radio value="YES">是</Radio>
                      <Radio value="NO">否</Radio>
                    </Radio.Group>
                  </Form.Item>
                </Col>
              </>
            )}
          </>
        )}
      </Row>
    </div>
  )
}
export default ExcuteField
