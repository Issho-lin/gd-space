import { Form, Select } from '@components'
import Title from './title'
import { useTranslation } from 'react-i18next'
import type { FormInstance } from 'antd'
import {
  Button,
  Card,
  Cascader,
  Col,
  DatePicker,
  Input,
  InputNumber,
  Radio,
  Row,
  Space,
} from 'antd'
import { SPLIT_MODE_MAP, SPLIT_MODE_OPTIONS } from './const'
import { useApi, useLocation } from '@hooks'
import { useCallback, useEffect, useState } from 'react'
import dayjs from 'dayjs'
import styles from './create.module.less'

interface WProps {
  value?: {
    weightFactorHoliday?: number | null
    weightFactorWeekday?: number | null
    weightFactorWeekend?: number | null
  }
  onChange?: (v: WProps['value']) => void
}

const WeightFactor: React.FC<WProps> = ({ value, onChange }) => {
  const { t } = useTranslation('energy')
  return (
    <Row style={{ width: '426.66px' }} justify="space-between">
      <InputNumber
        value={value?.weightFactorWeekday}
        onChange={(v) => onChange?.({ ...value, weightFactorWeekday: v })}
        style={{ width: '130px' }}
        addonBefore={t('quota.plan.weekday')}
        min={0}
        precision={2}
      />
      <InputNumber
        value={value?.weightFactorWeekend}
        onChange={(v) => onChange?.({ ...value, weightFactorWeekend: v })}
        style={{ width: '130px' }}
        addonBefore={t('quota.plan.weekend')}
        min={0}
        precision={2}
      />
      <InputNumber
        value={value?.weightFactorHoliday}
        onChange={(v) => onChange?.({ ...value, weightFactorHoliday: v })}
        style={{ width: '130px' }}
        addonBefore={t('quota.plan.holiday')}
        min={0}
        precision={2}
      />
    </Row>
  )
}

interface IProps {
  value?: { min?: number | null | string; max?: number | null | string }
  onChange?: (v: IProps['value']) => void
  disabled?: boolean[]
}

const InputRange: React.FC<IProps> = ({ value, onChange, disabled }) => {
  return (
    <Space.Compact style={{ width: '100%' }}>
      <InputNumber
        value={value?.min}
        onChange={(v) => onChange?.({ ...value, min: v })}
        style={{ width: '50%' }}
        disabled={disabled?.[0]}
      />
      <Button disabled style={{ marginLeft: 0 }}>
        ~
      </Button>
      <InputNumber
        value={value?.max}
        onChange={(v) => onChange?.({ ...value, max: v })}
        style={{ width: '50%' }}
        disabled={disabled?.[1]}
      />
    </Space.Compact>
  )
}

interface Props {
  form?: FormInstance
  onFinish?: (v: any) => void
  operateType: number
}

const FirstStep: React.FC<Props> = ({ form, onFinish, operateType }) => {
  const { t } = useTranslation('energy')

  const { query } = useLocation<{ projectId: number }>()

  const { useEnergyTypeList, useEnergyModelApi } = useApi('EnergyQuota')
  const { energyTypeList, energyTypeMap } = useEnergyTypeList(query.projectId)
  const { getModelList, modelList, getModelSubItemTree, subItemTree } = useEnergyModelApi()

  const [energyTypeId, setEnergyTypeId] = useState<number>()

  const initModelTree = useCallback(
    (modelId: number) => {
      if (!modelId) return
      getModelSubItemTree({ modelId })
    },
    [getModelSubItemTree],
  )

  useEffect(() => {
    if (!query.projectId || !energyTypeId) {
      return
    }
    getModelList({ projectId: query.projectId, energyTypeId, modelStatus: 1 }).then((res) => {
      if (!form) return
      const defultEnergyModelId = form.getFieldValue('energyModelId')
      const defultEnergyModelName = res.find((item) => item.value === defultEnergyModelId)?.label
      form.setFieldsValue({ energyModelName: defultEnergyModelName })
      initModelTree(defultEnergyModelId)
    })
  }, [energyTypeId, form, getModelList, initModelTree, query.projectId])

  const isNull = (v) => {
    return typeof v !== 'number' && !v
  }

  const rangeValidator = (_, value) => {
    console.log(value)
    if (isNull(value?.min) || isNull(value?.max)) {
      return Promise.reject(new Error(t('quota.plan.range_tips')))
    }
    if (value.min >= value.max) {
      return Promise.reject(new Error(t('quota.plan.range_valid_tips')))
    }
    return Promise.resolve()
  }

  const weightValidator = (_, value) => {
    if (
      isNull(value?.weightFactorHoliday) ||
      isNull(value?.weightFactorWeekday) ||
      isNull(value?.weightFactorWeekend)
    ) {
      return Promise.reject(new Error(t('quota.plan.weighting_tips')))
    }
    return Promise.resolve()
  }

  const dateValidator = (_, value) => {
    if (isNull(value)) {
      return Promise.reject(new Error(t('quota.plan.plan_from_to_tips')))
    }
    const [start, end] = value
    if (dayjs(end).diff(dayjs(start), 'year', true) > 3) {
      return Promise.reject(new Error(t('quota.plan.plan_from_to_range_tips')))
    }
    return Promise.resolve()
  }

  const [splitType, setSplitType] = useState<number>()
  const [unit, setUnit] = useState<string>()

  const onSubmit = (values) => {
    const energyTypeName = energyTypeMap.current.get(values.typeConfigId)
    const [planStartDate, planEndDate] = values.planDate.map((item) =>
      dayjs(item).format('YYYY-MM-DD'),
    )

    onFinish?.({
      ...values,
      energyTypeName,
      ...query,
      planDate: `${planStartDate}~${planEndDate}`,
      planStartDate,
      planEndDate,
      splitTypeName: SPLIT_MODE_MAP.get(values.splitType),
      unit,
      // quotaItemName: values.energyModelName + '/' + values.energyModelSubItemName,
    })
  }

  useEffect(() => {
    setTimeout(() => {
      if (!form) return
      setEnergyTypeId(form.getFieldValue('typeConfigId'))
      setSplitType(form.getFieldValue('splitType'))
      setUnit(form.getFieldValue('unit'))
    }, 500)
  }, [form])

  return (
    <Form
      form={form}
      layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
      style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
      onFinish={onSubmit}
    >
      <Title name={t('quota.plan.plan_info')} />
      <Row>
        <Col span={12}>
          <Form.Item
            name="planName"
            label={t('quota.plan.plan_name')}
            rules={[
              { required: true, message: t('quota.plan.plan_name_tips') },
              { pattern: /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/, message: '不能包含特殊字符和空格' },
            ]}
          >
            <Input
              autoComplete="off"
              placeholder={t('quota.plan.plan_name_tips')}
              style={{ width: '100%' }}
              maxLength={50}
              showCount
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label={t('quota.plan.energy_type')}
            name="typeConfigId"
            rules={[{ required: true, message: t('quota.plan.energy_type_tips') }]}
          >
            <Select
              options={energyTypeList}
              placeholder={t('quota.plan.energy_type_tips')}
              style={{ width: '100%' }}
              disabled={operateType === 2}
              onChange={(v, opt) => {
                // @ts-ignore
                setUnit(opt.extra)
                setEnergyTypeId(v)
                form?.resetFields(['energyModelId', 'energyModelSubItemId'])
              }}
            />
          </Form.Item>
        </Col>
      </Row>
      <Title name={t('quota.plan.quota_info')} />
      <Row>
        <Col span={12}>
          <Form.Item
            label="选择模型"
            name="energyModelId"
            rules={[{ required: true, message: '请选择模型' }]}
            style={{ display: operateType === 1 ? 'block' : 'none' }}
          >
            <Select
              options={modelList}
              placeholder="请选择模型"
              allowClear={false}
              onChange={(e, opt: any) => {
                initModelTree(e)
                form?.resetFields(['energyModelSubItemId'])
                form?.setFieldsValue({
                  energyModelName: opt.label,
                })
              }}
            />
          </Form.Item>
          <Form.Item
            label="选择模型"
            name="energyModelName"
            required
            style={{ display: operateType === 2 ? 'block' : 'none' }}
          >
            <Input disabled />
          </Form.Item>
          <Form.Item
            label={t('quota.plan.plan_from_to')}
            name="planDate"
            required
            rules={[{ validator: dateValidator }]}
          >
            <DatePicker.RangePicker
              style={{ width: '100%' }}
              disabledDate={(cur) => cur && dayjs().isAfter(cur)}
            />
          </Form.Item>
          <Form.Item
            label={t('quota.plan.split_mode')}
            name="splitType"
            rules={[{ required: true }]}
          >
            <Radio.Group onChange={(e) => setSplitType(e.target.value)}>
              {SPLIT_MODE_OPTIONS.map((item) => (
                <Radio key={item.value} value={item.value}>
                  {item.label}
                </Radio>
              ))}
            </Radio.Group>
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="选择分项"
            name="energyModelSubItemId"
            rules={[{ required: true, message: '请选择分项' }]}
            style={{ display: operateType === 1 ? 'block' : 'none' }}
            required
          >
            <Cascader
              options={subItemTree}
              placeholder="请选择分项"
              // loadData={loadData}
              changeOnSelect
              allowClear={false}
              onChange={(_e, opt) => {
                // console.log(e, opt)
                form?.setFieldsValue({
                  energyModelSubItemName: opt.map((item) => item.label).join('/'),
                })
              }}
            />
          </Form.Item>
          <Form.Item
            label="选择分项"
            name="energyModelSubItemName"
            required
            style={{ display: operateType === 2 ? 'block' : 'none' }}
          >
            <Input disabled />
          </Form.Item>
          <Form.Item
            label={t('quota.plan.energy_total')}
            name="totalEnergy"
            rules={[{ required: true, message: t('quota.plan.energy_total_tips') }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              suffix={unit}
              placeholder={t('quota.plan.energy_total_tips')}
              autoComplete="off"
              controls={false}
            />
          </Form.Item>

          {splitType === 1 && (
            <Form.Item
              label={t('quota.plan.weighting_coefficient')}
              name="weightFactor"
              rules={[{ validator: weightValidator }]}
              required
            >
              <WeightFactor />
            </Form.Item>
          )}
        </Col>
      </Row>
      <Title name={t('quota.plan.quota_bias')} />
      <Row>
        <Col span={12}>
          <Form.Item
            label={t('quota.plan.normal_range')}
            name="normalRange"
            required
            rules={[{ validator: rangeValidator }]}
            initialValue={{ min: -10, max: 10 }}
          >
            <InputRange
              onChange={(v) => {
                const minDeviationRange = form?.getFieldValue('minDeviationRange')
                const maxDeviationRange = form?.getFieldValue('maxDeviationRange')
                form?.setFieldsValue({
                  minDeviationRange: { ...minDeviationRange, max: v?.min },
                  maxDeviationRange: { ...maxDeviationRange, min: v?.max },
                })
              }}
            />
          </Form.Item>
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <Form.Item
            labelCol={{ span: 3 }}
            label={t('quota.plan.quota_bias')}
            required
            colon={false}
          />
        </Col>
        <Col span={12}>
          <Form.Item
            label={t('quota.plan.min_bias_range')}
            name="minDeviationRange"
            rules={[{ validator: rangeValidator }]}
            initialValue={{ min: -30, max: -10 }}
          >
            <InputRange
              disabled={[false, true]}
              onChange={(v) => {
                form?.setFieldValue('seriousDeviationMinRange', { min: '无限', max: v?.min })
              }}
            />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label={t('quota.plan.max_bias_rang')}
            name="maxDeviationRange"
            rules={[{ validator: rangeValidator }]}
            initialValue={{ min: 10, max: 30 }}
          >
            <InputRange
              disabled={[true, false]}
              onChange={(v) => {
                form?.setFieldValue('seriousDeviationMaxRange', { min: v?.max, max: '无限' })
              }}
            />
          </Form.Item>
        </Col>
      </Row>
      <Row>
        <Col span={24}>
          <Form.Item
            labelCol={{ span: 3 }}
            label={t('quota.plan.big_bias')}
            required
            colon={false}
          />
        </Col>
        <Col span={12}>
          <Form.Item
            label={t('quota.plan.min_bias_range')}
            name="seriousDeviationMinRange"
            initialValue={{ min: '无限', max: -30 }}
          >
            <InputRange disabled={[true, true]} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label={t('quota.plan.max_bias_rang')}
            name="seriousDeviationMaxRange"
            initialValue={{ min: 30, max: '无限' }}
          >
            <InputRange disabled={[true, true]} />
          </Form.Item>
        </Col>
      </Row>
      <Card style={{ marginTop: 30 }}>
        <div className={styles.desc}>
          <div className={styles.title}>计划时间说明：</div>
          <div>只允许设置未来日期。最多可设置3年的计划时间。</div>
        </div>
        <div className={styles.desc}>
          <div className={styles.title}>按时间平均拆分：</div>
          <div>
            选择按计划按平均拆分至每日。以能耗总量平均拆分到每日为例，设置2024-01-01～2024-12-31
            ，365天能耗总额为2400kWh，按照平均拆分，每天即为2400/365=6.57kWh（截取保留2位小数）。
          </div>
        </div>
        <div className={styles.desc}>
          <div className={styles.title}>按日类型权重拆分：</div>
          <div>
            可选择日类型权重拆分，权重拆分即将计划时间段每一天匹配日类型，按照日类型系数为每一天分配能耗量，系统会自动计算具体能耗量到每一天。例如：设置2023-05-01～2023-05-07，7天能耗总额为449.92kWh，工作日为1.1，周末为1.2，节假日为0.7，这7天中前5天为节假日、1天为工作日、1天为周末，则工作日用能=【1.1/（1*1.1+1*1.2+5*0.7）】*1（天）*449.92=85.33kWh，节假日用能=【0.7/（1*1.1+1*1.2+5*0.7）】*5（天）*449.92=271.50kWh，节假日每天用能=271.50/5=54.3,周末用能=【1.2/（1*1.1+1*1.2+5*0.7）】*1（天）*449.92=271.50kWh
          </div>
        </div>
        <div className={styles.desc}>
          <div className={styles.title}>定额偏差设置：</div>
          <div>
            设置能耗日历和能耗趋势对比中判断偏差程度的范围，偏差范围之间不能重合。例如
            填写正常范围为-20%~+20%,那么当天的实际值对比计划值，高20%或低20%范围内属于正常偏差。设置定额偏差最小偏差范围不能大于-20%，最大偏差范围不能小于+20，严重偏差最小偏差范围是定额偏差设置的最小偏差范围从无限~最小值，最大偏差范围是定额偏差设置的最大偏差范围从最大值~无限
          </div>
        </div>
        <div className={styles.desc}>
          <div className={styles.title}>模型锁定说明：</div>
          <div>
            为能耗模型设置定额计划后，该模型被锁定，无法进行删除操作，如需删除需要先删除所关联的定额计划。
          </div>
        </div>
      </Card>
    </Form>
  )
}
export default FirstStep
