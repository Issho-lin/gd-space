import { useCallback, useEffect, useState } from 'react'
import styles from './create.module.less'
import { useParams, useNavigate } from 'react-router-dom'
import MainWithCard from '@/layouts/withCard'
import { checkRangeOptions, generationMethodOptions, selectAfter } from './const'
import { Select, Radio, Input, InputNumber, Space, DatePicker, TreeSelect } from 'antd'
import { SubTitle, ButtonSeries, Button, Form, UploadPicture } from '@/components'
import { useApi, useLocation } from '@/hooks'
import dayjs from 'dayjs'
import { QualityStandard } from '@/api/facility'
import type { QualityConfig } from '@/api/facility'
import { Regs } from '@/utils/check'
interface IProps {
  defaultValues?: any
}
const CreateMetrics: React.FC<IProps> = ({ defaultValues }) => {
  const {
    query: { id },
  } = useLocation<{ id: number }>()
  const navigate = useNavigate()
  const {
    QualityCfg: { useQualityMajorApi },
    QualityStandard: { useQualityStandardPlanApi, useQualityStandardMetricsApi },
  } = useApi('Facility')
  const { majorClassifyTree, getMajorClassifyTree } = useQualityMajorApi()
  const { fetchQueryStandardPlanInfo, standardPlanInfo } = useQualityStandardPlanApi()
  const { fetchAddMetrics, fetchUpdateStandardMetrics } = useQualityStandardMetricsApi()
  useEffect(() => {
    getMajorClassifyTree({})
  }, [getMajorClassifyTree])
  useEffect(() => {
    fetchQueryStandardPlanInfo()
  }, [fetchQueryStandardPlanInfo])
  const [form] = Form.useForm()
  const { operate } = useParams<{ operate: string }>()
  const [planId, setPlanId] = useState<number>()
  const [unit, setUnit] = useState<number>(1)
  const onFinish = useCallback(
    (values: any) => {
      let params: any = null
      if (`${operate}` === '2' && id) {
        params = {
          id,
          checkMethod: values.checkMethod,
          endDate: values.endDate ? values.endDate?.format('YYYY-MM-DD HH:mm:ss') : undefined,
          frequencyStartDate: values.frequencyStartDate
            ? values.frequencyStartDate?.format('YYYY-MM-DD HH:mm:ss')
            : undefined,
          targetImg: values.targetImg ? JSON.stringify(values.targetImg) : '',
          targetName: values.targetName,
          targetRequire: values.targetRequire,
          targetScore: values.targetScore,
          checkFrequency: values?.checkFrequency,
          frequencyUnit: values.generationMethod === 1 ? unit : undefined,
        }

        fetchUpdateStandardMetrics.run(params, () =>
          navigate('/facilities/quality/standard/metrics'),
        )
      } else {
        params = {
          ...values,
          endDate: values.endDate ? values.endDate?.format('YYYY-MM-DD HH:mm:ss') : undefined,
          checkRange: undefined,
          targetImg: values.targetImg ? JSON.stringify(values.targetImg) : undefined,
          frequencyUnit: values.generationMethod === 1 ? unit : undefined,
          frequencyStartDate: values.frequencyStartDate
            ? values.frequencyStartDate?.format('YYYY-MM-DD HH:mm:ss')
            : undefined,
        }
        fetchAddMetrics.run(params, () => navigate('/facilities/quality/standard/metrics'))
      }
    },
    [operate, id, unit, fetchUpdateStandardMetrics, navigate, fetchAddMetrics],
  )
  useEffect(() => {
    const fieldsValue = form.getFieldsValue()
    if (!fieldsValue.generationMethod) form.setFieldsValue({ generationMethod: 2 })
  }, [form])
  const onSelected = (checkPlanId: number) => {
    setPlanId(checkPlanId)
    form.setFieldsValue({
      checkRange: standardPlanInfo.find((item) => item.id === checkPlanId)?.checkRange,
      endDate: undefined,
    })
  }
  const disabledDate = useCallback(
    (cur) => {
      const planItem = standardPlanInfo.find((item) => item.id === planId)
      if (planItem?.isAlways) {
        return cur && cur <= dayjs(planItem?.startDate)
      } else {
        return cur < dayjs(planItem?.startDate) || cur >= dayjs(planItem?.endDate).add(1, 'day')
      }
    },
    [planId, standardPlanInfo],
  )

  const renderTreeNode = (data: QualityConfig.ResMajorClassifyTree[]) => {
    return data.map((item) => {
      if (item.children.length) {
        item.disabled = true
        return (
          <TreeSelect.TreeNode
            key={item.id}
            title={item.classificationName}
            value={item.id}
            disabled={item.disabled}
          >
            {renderTreeNode(item.children)}
          </TreeSelect.TreeNode>
        )
      }
      return (
        // @ts-ignore
        <TreeSelect.TreeNode
          {...item}
          key={item.id}
          title={item.classificationName}
          value={item.id}
        />
      )
    })
  }
  useEffect(() => {
    if (`${operate}` !== '2' || !defaultValues) return
    if (defaultValues.frequencyUnit) setUnit(defaultValues.frequencyUnit)
    if (defaultValues.checkPlanId) setPlanId(defaultValues.checkPlanId)
    form.setFieldsValue(defaultValues)
  }, [defaultValues, operate, form])
  const addonAfter = (
    <Select options={selectAfter} value={unit} onChange={(val: number) => setUnit(val)} />
  )
  return (
    <MainWithCard
      noGap
      mainClassName={styles.main}
      card={
        <div className={styles.tool}>
          <SubTitle>{`${operate}` === '1' ? '新增' : '编辑'}考核指标</SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button
              type="primary"
              onClick={() => form.submit()}
              loading={fetchAddMetrics.loading || fetchUpdateStandardMetrics.loading}
            >
              保存
            </Button>
          </ButtonSeries>
        </div>
      }
    >
      <div className={styles.content}>
        <Form
          form={form}
          layoutMode="horizontal"
          style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
          onFinish={onFinish}
          layout={{ labelCol: { span: 4 }, wrapperCol: { span: 12 } }}
        >
          <Form.Item
            label="所属计划"
            name="checkPlanId"
            rules={[{ required: true, message: '请选择所属计划' }]}
          >
            <Select
              disabled={`${operate}` === '1' ? false : true}
              options={standardPlanInfo}
              placeholder="请选择所属计划"
              onChange={onSelected}
            />
          </Form.Item>
          <Form.Item label="核查范围" name="checkRange" rules={[{ required: false }]}>
            <Radio.Group options={checkRangeOptions} disabled />
          </Form.Item>
          <Form.Item
            label="专业类别"
            name="checkProfessionCategoryId"
            rules={[{ required: true, message: '请选择专业类别' }]}
          >
            <TreeSelect
              disabled={`${operate}` === '1' ? false : true}
              placeholder="请选择专业类别"
              allowClear={false}
            >
              {renderTreeNode(majorClassifyTree)}
            </TreeSelect>
          </Form.Item>
          <Form.Item
            label="指标名称"
            name="targetName"
            rules={[
              { required: true, message: '请输入指标名称' },
              { max: 100, message: '不超过100个字符' },
              { pattern: Regs.cnEnNum, message: '不能有空格及特殊字符' },
            ]}
          >
            <Input autoComplete="off" placeholder="请输入指标名称" maxLength={100} />
          </Form.Item>
          <Form.Item
            label="指标分值"
            name="targetScore"
            rules={[{ required: true, message: '请输入指标分值' }]}
          >
            <InputNumber min={0} max={100} style={{ width: '100%' }} placeholder="请输入指标分值" />
          </Form.Item>
          <Form.Item
            label="指标要求"
            name="targetRequire"
            rules={[{ required: false }, { max: 1000, message: '不超过1000个字符' }]}
          >
            <Input.TextArea
              placeholder="请输入指标要求"
              maxLength={1000}
              showCount={true}
              autoSize={{ minRows: 4, maxRows: 6 }}
            />
          </Form.Item>
          <Form.Item label="图片">
            <Space>
              <Form.Item name="targetImg" noStyle>
                <UploadPicture
                  maxCount={6}
                  uploadUrl={QualityStandard.StandardMetricsUploadUrl}
                  imagePath={defaultValues?.imagePath}
                  accept="image/jpeg,image/jpg,image/png"
                />
              </Form.Item>
              <span className={styles.help}>
                目前支持的文件类型为jpg、png，限制上传6张，图片限制10M
              </span>
            </Space>
          </Form.Item>
          <Form.Item
            label="检查方法"
            name="checkMethod"
            rules={[{ required: false }, { max: 1000, message: '不超过1000个字符' }]}
          >
            <Input.TextArea
              placeholder="请输入检查方法"
              maxLength={1000}
              showCount={true}
              autoSize={{ minRows: 4, maxRows: 6 }}
            />
          </Form.Item>
          <Form.Item label="生成方式" name="generationMethod" rules={[{ required: false }]}>
            <Radio.Group
              options={generationMethodOptions}
              disabled={`${operate}` === '1' ? false : true}
            />
          </Form.Item>
          <Form.Item
            noStyle
            shouldUpdate={(prev, cur) => prev.generationMethod !== cur.generationMethod}
          >
            {({ getFieldValue }) => {
              const method = getFieldValue('generationMethod')
              if (method === 1) {
                return (
                  <>
                    <Form.Item
                      label="频次任务开始时间"
                      name="frequencyStartDate"
                      rules={[{ required: true }]}
                    >
                      <DatePicker
                        format="YYYY年MM月DD日"
                        disabledDate={(cur) => cur < dayjs().startOf('day')}
                      />
                    </Form.Item>
                    <Form.Item label="检查频次">
                      <Form.Item name="checkFrequency" rules={[{ required: true }]} noStyle>
                        <InputNumber min={0} addonAfter={addonAfter} />
                      </Form.Item>
                    </Form.Item>
                  </>
                )
              }
              if (method === 2) {
                return null
              }
            }}
          </Form.Item>
          <Form.Item label="截止日期" name="endDate" rules={[{ required: true }]}>
            <DatePicker format="YYYY年MM月DD日" disabledDate={disabledDate} />
          </Form.Item>
        </Form>
      </div>
    </MainWithCard>
  )
}
export default CreateMetrics
