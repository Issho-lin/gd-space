import { Icon, Select } from '@components'
import styles from './index.module.less'
import type { FormInstance } from 'antd'
import { Col, InputNumber, Row, type FormListFieldData, Form, TreeSelect, Input } from 'antd'
import {
  DATA_TYPE_OPTIONS,
  LOSS_STAT_CYCLE_TYPE,
  LOSS_STAT_CYCLE_TYPE_OPTIONS,
  LOSS_STAT_TIME_TYPE_OPTIONS,
  LOSS_TYPE,
  LOSS_TYPE_OPTIONS,
  OPERATOR_OPTIONS,
  QUOTA_STAT_CYCLE_TYPE_OPTIONS,
  QUOTA_WARN_TYPE_OPTIONS,
  STAT_CYCLE_TYPE,
  STAT_CYCLE_TYPE_OPTIONS,
  TRIGGER_TYPE,
  TRIGGER_TYPE_OPTIONS,
  TRIGGER_MODE,
  TRIGGER_MODE_OPTIONS,
  QUOTA_WARN_TYPE,
} from './const'
import { useEffect, useMemo } from 'react'
import { useApi } from '@hooks'
import { isValidBetween } from '../tool'

interface IProps {
  title: string
  projectId: number
  field: FormListFieldData
  form: FormInstance
  onRemove: () => void
  energyTypeList?: OptionsType[]
  modelList?: OptionsType[]
}

const TriggerField: React.FC<IProps> = ({
  title,
  projectId,
  field: { key, name, ...restField },
  form,
  onRemove,
  energyTypeList,
  modelList,
}) => {
  const triggerType = Form.useWatch(['trigger', name, 'triggerType'])
  const triggerMode = Form.useWatch(['trigger', name, 'triggerMode'])
  const energyTypeId = Form.useWatch(['trigger', name, 'energyTypeId'])
  const modelId = Form.useWatch(['trigger', name, 'modelId'])
  const subItemId = Form.useWatch(['trigger', name, 'subItemId'])
  const lossStatCycle = Form.useWatch(['trigger', name, 'lossStatCycle'])
  const lossType = Form.useWatch(['trigger', name, 'lossType'])
  const operator = Form.useWatch(['trigger', name, 'operator'])
  const lossOperator = Form.useWatch(['trigger', name, 'lossOperator'])
  const quotaWarnType = Form.useWatch(['trigger', name, 'quotaWarnType'])

  const { useEnergyModelApi, useQuotaPlanListApi } = useApi('EnergyQuota')
  const { getModelSubItemTree, subItemTree } = useEnergyModelApi()
  const { getQuotaPlanList, quotaPlanList } = useQuotaPlanListApi()

  useEffect(() => {
    if (modelId) {
      getModelSubItemTree({ modelId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelId])

  useEffect(() => {
    if (!projectId) {
      return
    }
    if (triggerType === TRIGGER_TYPE.ENERGY_TYPE && energyTypeId) {
      getQuotaPlanList({ projectId, typeConfigId: energyTypeId })
    } else if (triggerType === TRIGGER_TYPE.ENERGY_MODEL && subItemId) {
      getQuotaPlanList({ projectId, modelId, subItemId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId, triggerType, energyTypeId, modelId, subItemId])

  const TRIGGER_MODE_SELECT_OPTIONS = useMemo(() => {
    if (triggerType === TRIGGER_TYPE.ENERGY_MODEL) {
      return TRIGGER_MODE_OPTIONS
    }
    return TRIGGER_MODE_OPTIONS.filter((item) => item.value !== TRIGGER_MODE.LOSS)
  }, [triggerType])

  const unit = useMemo(() => {
    if (triggerType === TRIGGER_TYPE.ENERGY_MODEL) {
      console.log(modelList)
      return modelList?.find((item) => item.value === modelId)?.extra ?? ''
    } else if (triggerType === TRIGGER_TYPE.ENERGY_TYPE) {
      return energyTypeList?.find((item) => item.value === energyTypeId)?.extra ?? ''
    }
    return ''
  }, [energyTypeId, energyTypeList, modelId, modelList, triggerType])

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
            name={[name, 'triggerType']}
            rules={[{ required: true }]}
            label="选择对象"
            initialValue={TRIGGER_TYPE.ENERGY_MODEL}
          >
            <Select
              options={TRIGGER_TYPE_OPTIONS}
              onChange={() => {
                form.resetFields([['trigger', name, 'triggerMode']])
              }}
            />
          </Form.Item>
        </Col>
        {triggerType === TRIGGER_TYPE.ENERGY_MODEL ? (
          <Col span={8}>
            <Form.Item required label="能耗模型" style={{ marginBottom: 0 }}>
              <Row gutter={10}>
                <Col span={12}>
                  <Form.Item
                    {...restField}
                    name={[name, 'modelId']}
                    rules={[{ required: true, message: '请选择模型' }]}
                  >
                    <Select
                      options={modelList}
                      onChange={() => {
                        form.resetFields([
                          ['trigger', name, 'subItemId'],
                          ['trigger', name, 'quotaPlanId'],
                        ])
                      }}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    {...restField}
                    name={[name, 'subItemId']}
                    rules={[{ required: true, message: '请选择模型分项' }]}
                  >
                    <TreeSelect
                      treeData={subItemTree}
                      popupMatchSelectWidth={false}
                      onChange={() => {
                        form.resetFields([['trigger', name, 'quotaPlanId']])
                      }}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Form.Item>
          </Col>
        ) : (
          <Col span={8}>
            <Form.Item
              {...restField}
              name={[name, 'energyTypeId']}
              rules={[{ required: true, message: '请选择能源类型' }]}
              label="能源类型"
            >
              <Select
                options={energyTypeList}
                onChange={() => {
                  form.resetFields([['trigger', name, 'quotaPlanId']])
                }}
              />
            </Form.Item>
          </Col>
        )}
        <Col span={8}>
          <Form.Item
            {...restField}
            name={[name, 'triggerMode']}
            rules={[{ required: true, message: '请选择触发方式' }]}
            label="触发方式"
          >
            <Select options={TRIGGER_MODE_SELECT_OPTIONS} />
          </Form.Item>
        </Col>
        {triggerMode === TRIGGER_MODE.DATA && (
          <>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'dataType']}
                rules={[{ required: true, message: '请选择数据类型' }]}
                label="数据类型"
              >
                <Select options={DATA_TYPE_OPTIONS} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item required label="等比策略" style={{ marginBottom: 0 }}>
                <Row gutter={10}>
                  <Col span={8}>
                    <Form.Item
                      {...restField}
                      name={[name, 'operator']}
                      rules={[{ required: true, message: '请选择等比条件' }]}
                    >
                      <Select
                        options={OPERATOR_OPTIONS}
                        onChange={() => {
                          form.resetFields([['trigger', name, 'operatorValue']])
                        }}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={16}>
                    {operator === 'between' ? (
                      <Form.Item
                        {...restField}
                        name={[name, 'operatorValue']}
                        rules={[
                          {
                            validator: (_, value) => {
                              if (!value || !isValidBetween(value)) {
                                return Promise.reject(
                                  new Error('范围用逗号隔开，如“20,30”表示大于等于20小于30'),
                                )
                              }
                              return Promise.resolve()
                            },
                          },
                        ]}
                      >
                        <Input
                          style={{ width: '100%' }}
                          addonAfter="绝对值"
                          title="范围用逗号隔开，如“20,30”表示大于等于20小于30"
                          placeholder="范围用逗号隔开"
                        />
                      </Form.Item>
                    ) : (
                      <Form.Item
                        {...restField}
                        name={[name, 'operatorValue']}
                        rules={[{ required: true, message: '请输入数值' }]}
                      >
                        <InputNumber style={{ width: '100%' }} addonAfter="绝对值" />
                      </Form.Item>
                    )}
                  </Col>
                </Row>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item required label="统计周期" style={{ marginBottom: 0 }}>
                <Row gutter={10}>
                  <Col span={12}>
                    <Form.Item
                      {...restField}
                      name={[name, 'statCycle']}
                      rules={[{ required: true, message: '请输入统计周期' }]}
                    >
                      <InputNumber style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      {...restField}
                      name={[name, 'statCycleType']}
                      rules={[{ required: true, message: '请选择周期类型' }]}
                      initialValue={STAT_CYCLE_TYPE.HOUR}
                    >
                      <Select options={STAT_CYCLE_TYPE_OPTIONS} />
                    </Form.Item>
                  </Col>
                </Row>
              </Form.Item>
            </Col>
          </>
        )}
        {triggerMode === TRIGGER_MODE.LOSS && (
          <>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'lossType']}
                rules={[{ required: true, message: '请选择损耗类型' }]}
                label="损耗类型"
              >
                <Select options={LOSS_TYPE_OPTIONS} />
              </Form.Item>
            </Col>
            {(lossType === LOSS_TYPE.LOSS_DOSAGE || lossType === LOSS_TYPE.BOTH_DOSAGE_RATIO) && (
              <Col span={8}>
                <Form.Item required label="损耗量设置" style={{ marginBottom: 0 }}>
                  <Row gutter={10}>
                    <Col span={8}>
                      <Form.Item
                        {...restField}
                        name={[name, 'operator']}
                        rules={[{ required: true, message: '请选择等比条件' }]}
                      >
                        <Select
                          options={OPERATOR_OPTIONS}
                          onChange={() => {
                            form.resetFields([['trigger', name, 'operatorValue']])
                          }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={16}>
                      {operator === 'between' ? (
                        <Form.Item
                          {...restField}
                          name={[name, 'operatorValue']}
                          rules={[
                            {
                              validator: (_, value) => {
                                if (!value || !isValidBetween(value)) {
                                  return Promise.reject(
                                    new Error('范围用逗号隔开，如“20,30”表示大于等于20小于30'),
                                  )
                                }
                                return Promise.resolve()
                              },
                            },
                          ]}
                        >
                          <Input
                            style={{ width: '100%' }}
                            addonAfter={unit}
                            title="范围用逗号隔开，如“20,30”表示大于等于20小于30"
                            placeholder="范围用逗号隔开"
                          />
                        </Form.Item>
                      ) : (
                        <Form.Item
                          {...restField}
                          name={[name, 'operatorValue']}
                          rules={[{ required: true, message: '请输入数值' }]}
                        >
                          <InputNumber style={{ width: '100%' }} addonAfter={unit} />
                        </Form.Item>
                      )}
                    </Col>
                  </Row>
                </Form.Item>
              </Col>
            )}
            {(lossType === LOSS_TYPE.LOSS_RATIO || lossType === LOSS_TYPE.BOTH_DOSAGE_RATIO) && (
              <Col span={8}>
                <Form.Item required label="损耗比例设置" style={{ marginBottom: 0 }}>
                  <Row gutter={10}>
                    <Col span={8}>
                      <Form.Item
                        {...restField}
                        name={[name, 'lossOperator']}
                        rules={[{ required: true, message: '请选择等比条件' }]}
                      >
                        <Select
                          options={OPERATOR_OPTIONS}
                          onChange={() => {
                            form.resetFields([['trigger', name, 'lossOperatorValue']])
                          }}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={16}>
                      {lossOperator === 'between' ? (
                        <Form.Item
                          {...restField}
                          name={[name, 'lossOperatorValue']}
                          rules={[
                            {
                              validator: (_, value) => {
                                if (!value || !isValidBetween(value)) {
                                  return Promise.reject(
                                    new Error('范围用逗号隔开，如“20,30”表示大于等于20小于30'),
                                  )
                                }
                                return Promise.resolve()
                              },
                            },
                          ]}
                        >
                          <Input
                            style={{ width: '100%' }}
                            addonAfter="%"
                            title="范围用逗号隔开，如“20,30”表示大于等于20小于30"
                            placeholder="范围用逗号隔开"
                          />
                        </Form.Item>
                      ) : (
                        <Form.Item
                          {...restField}
                          name={[name, 'lossOperatorValue']}
                          rules={[{ required: true, message: '请输入数值' }]}
                        >
                          <InputNumber style={{ width: '100%' }} addonAfter="%" />
                        </Form.Item>
                      )}
                    </Col>
                  </Row>
                </Form.Item>
              </Col>
            )}
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'lossStatCycle']}
                rules={[{ required: true, message: '请选择统计周期' }]}
                label="统计周期"
              >
                <Select options={LOSS_STAT_CYCLE_TYPE_OPTIONS} />
              </Form.Item>
            </Col>
            {lossStatCycle === LOSS_STAT_CYCLE_TYPE.DEFINE && (
              <Col span={8}>
                <Form.Item label="时间周期" required style={{ marginBottom: 0 }}>
                  <Row gutter={10}>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, 'lossStatTime']}
                        rules={[{ required: true, message: '请输入时间周期' }]}
                      >
                        <InputNumber style={{ width: '100%' }} addonBefore="每" />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        {...restField}
                        name={[name, 'lossStatTimeType']}
                        rules={[{ required: true, message: '请选择周期类型' }]}
                      >
                        <Select options={LOSS_STAT_TIME_TYPE_OPTIONS} />
                      </Form.Item>
                    </Col>
                  </Row>
                </Form.Item>
              </Col>
            )}
          </>
        )}
        {triggerMode === TRIGGER_MODE.QUOTA && (
          <>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'quotaPlanId']}
                rules={[{ required: true, message: '请选择定额计划' }]}
                label="定额计划"
              >
                <Select options={quotaPlanList} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'quotaWarnType']}
                rules={[{ required: true, message: '请选择告警类型' }]}
                label="告警类型"
                initialValue={QUOTA_WARN_TYPE.RATIO_LIMIT}
              >
                <Select options={QUOTA_WARN_TYPE_OPTIONS} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                required
                label={
                  quotaWarnType === QUOTA_WARN_TYPE.DOSAGE_LIMIT
                    ? '定额差值超限设置'
                    : '定额比例超限设置'
                }
                style={{ marginBottom: 0 }}
              >
                <Row gutter={10}>
                  <Col span={8}>
                    <Form.Item
                      {...restField}
                      name={[name, 'operator']}
                      rules={[{ required: true, message: '请选择等比条件' }]}
                    >
                      <Select
                        options={OPERATOR_OPTIONS}
                        onChange={() => {
                          form.resetFields([['trigger', name, 'operatorValue']])
                        }}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={16}>
                    {operator === 'between' ? (
                      <Form.Item
                        {...restField}
                        name={[name, 'operatorValue']}
                        rules={[
                          {
                            validator: (_, value) => {
                              if (!value || !isValidBetween(value)) {
                                return Promise.reject(
                                  new Error('范围用逗号隔开，如“20,30”表示大于等于20小于30'),
                                )
                              }
                              return Promise.resolve()
                            },
                          },
                        ]}
                      >
                        <Input
                          style={{ width: '100%' }}
                          addonAfter={quotaWarnType === QUOTA_WARN_TYPE.DOSAGE_LIMIT ? unit : '%'}
                          title="范围用逗号隔开，如“20,30”表示大于等于20小于30"
                          placeholder="范围用逗号隔开"
                        />
                      </Form.Item>
                    ) : (
                      <Form.Item
                        {...restField}
                        name={[name, 'operatorValue']}
                        rules={[{ required: true, message: '请输入数值' }]}
                      >
                        <InputNumber
                          style={{ width: '100%' }}
                          addonAfter={quotaWarnType === QUOTA_WARN_TYPE.DOSAGE_LIMIT ? unit : '%'}
                        />
                      </Form.Item>
                    )}
                  </Col>
                </Row>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'quotaStatCycle']}
                rules={[{ required: true, message: '请选择统计周期' }]}
                label="统计周期"
              >
                <Select options={QUOTA_STAT_CYCLE_TYPE_OPTIONS} />
              </Form.Item>
            </Col>
          </>
        )}
      </Row>
    </div>
  )
}
export default TriggerField
