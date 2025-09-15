import Main from '@/layouts/detail'
import { Button } from '@/components'
import styles from './index.module.less'
import Title from './title'
import FormatInput from '@/components/form/formatInput'
import { Col, Row, Form, message } from 'antd'
import TriggerField from './fields/trigger'
import LimitField from './fields/limit'
import ExcuteField from './fields/excute'
import { useApi, useLocation } from '@hooks'
import { useEffect } from 'react'
import { excuteDataModel, limitDataModel, triggerDataModel } from './tool'
interface IP {
  defaultData?: any
  confirmLoading?: boolean
  onSubmit?: (data: any) => void
}

type QueryType = {
  projectId: number
  projectName: string
}

const CreateScene: React.FC<IP> = ({ defaultData, confirmLoading, onSubmit }) => {
  const {
    query: { projectId, projectName },
  } = useLocation<QueryType>()
  // api
  const { useEnergyTypeList, useEnergyModelApi } = useApi('EnergyQuota')
  const { energyTypeList, getEnergyTypeList } = useEnergyTypeList()
  const { modelList, getModelList } = useEnergyModelApi()
  const { useRoleApi } = useApi('Role')
  const { fetchRoleAuthRes, authOrg } = useRoleApi()
  const { useDeviceApi } = useApi('Scene')
  const { fetchProductTree, productTree } = useDeviceApi()
  // 基本信息表单对象
  const [form] = Form.useForm()
  // 监听表单
  const triggered = Form.useWatch(
    ({ trigger }) => trigger?.filter((item: any) => item).length,
    form,
  )
  const limited = Form.useWatch(({ limit }) => limit?.filter((item: any) => item).length, form)
  const excuted = Form.useWatch(({ excute }) => excute?.filter((item: any) => item).length, form)
  // 获取能源类型
  useEffect(() => {
    if (triggered && !energyTypeList?.length) {
      getEnergyTypeList({ projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [energyTypeList?.length, projectId, triggered])
  // 获取能耗模型
  useEffect(() => {
    if (triggered && !modelList?.length) {
      getModelList({ projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelList?.length, projectId, triggered])
  // 获取产品
  useEffect(() => {
    if ((limited || excuted) && !productTree?.length) {
      fetchProductTree({ projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productTree?.length, limited, excuted])
  // 获取推送机构
  useEffect(() => {
    if (excuted && !authOrg?.length) {
      fetchRoleAuthRes()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authOrg?.length, excuted])
  // 保存
  const onSave = (value: any) => {
    console.log(value)
    if (!value.excute) {
      message.info('请至少添加一个执行动作')
      return
    }
    const triggerList = triggerDataModel(value.trigger)
    const conditionList = limitDataModel(value.limit)
    const { activeDeviceList, activeNoticeList } = excuteDataModel(value.excute)
    const params = {
      projectId,
      projectName,
      sceneName: value.sceneName,
      sceneDesc: value.sceneDesc,
      triggerList,
      conditionList,
      activeDeviceList,
      activeNoticeList,
    }
    console.log(params)
    onSubmit?.(params)
  }

  useEffect(() => {
    if (defaultData) {
      form.setFieldsValue(defaultData)
    }
  }, [defaultData, form])

  return (
    <Main
      title={(!defaultData ? '创建' : '编辑') + '场景'}
      mode="submit"
      onSubmit={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        className={styles.form}
        onFinish={onSave}
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
      >
        <div className={styles.content}>
          <Title name="基本信息" />
          <Row justify="center" className={styles.box}>
            <Col span={12}>
              <Form.Item label="场景名称" name="sceneName" rules={[{ required: true }]}>
                <FormatInput
                  placeholder="输入场景名称"
                  maxLength={50}
                  width={312}
                  form={form as any}
                  name="sceneName"
                  showCount
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="场景描述" name="sceneDesc" rules={[{ required: true }]}>
                <FormatInput
                  placeholder="输入场景描述"
                  maxLength={200}
                  width={312}
                  form={form as any}
                  name="sceneDesc"
                  showCount
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.List name="trigger">
            {(fields, { add, remove }) => (
              <>
                <Title
                  name="触发条件"
                  desc="配置触发条件，有多个触发条件时，只要其中一个条件满足，即可触发"
                />
                <div className={styles.config_box}>
                  {fields.map((field, index) => (
                    <TriggerField
                      key={field.key}
                      form={form}
                      field={field}
                      projectId={projectId}
                      title={`触发条件${index + 1}`}
                      onRemove={() => remove(index)}
                      energyTypeList={energyTypeList}
                      modelList={modelList}
                    />
                  ))}
                  <div className={styles.empty}>
                    <Button type="primary" icon="add" size="large" onClick={() => add()}>
                      添加触发条件
                    </Button>
                  </div>
                </div>
              </>
            )}
          </Form.List>
          <Form.List name="limit">
            {(fields, { add, remove }) => (
              <>
                <Title
                  name="限制条件"
                  desc="配置限制条件，任意一个触发条件与全部的限制条件同时发生时，才能触发"
                />
                <div className={styles.config_box}>
                  {fields.map((field, index) => (
                    <LimitField
                      key={field.key}
                      form={form}
                      field={field}
                      projectId={projectId}
                      title={`限制条件${index + 1}`}
                      onRemove={() => remove(index)}
                      productTree={productTree}
                    />
                  ))}
                  <div className={styles.empty}>
                    <Button type="primary" icon="add" size="large" onClick={() => add()}>
                      添加限制条件
                    </Button>
                  </div>
                </div>
              </>
            )}
          </Form.List>
          <Form.List name="excute">
            {(fields, { add, remove }) => (
              <>
                <Title required name="执行动作" desc=" 配置执行的动作，例如：打开客厅空调" />
                <div className={styles.config_box}>
                  {fields.map((field, index) => (
                    <ExcuteField
                      key={field.key}
                      form={form}
                      field={field}
                      projectId={projectId}
                      title={`执行动作${index + 1}`}
                      onRemove={() => remove(index)}
                      orgList={authOrg}
                      productTree={productTree}
                    />
                  ))}
                  <div className={styles.empty}>
                    <Button type="primary" icon="add" size="large" onClick={() => add()}>
                      添加执行动作
                    </Button>
                  </div>
                </div>
              </>
            )}
          </Form.List>
        </div>
      </Form>
    </Main>
  )
}
export default CreateScene
