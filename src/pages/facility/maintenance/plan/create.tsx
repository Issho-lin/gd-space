import styles from './create.module.less'
import { Regs } from '@/utils/check'
import { useParams, useNavigate } from 'react-router-dom'
import MainWithCard from '@/layouts/withCard'
import {
  Card,
  Input,
  Select,
  DatePicker,
  Checkbox,
  TimePicker,
  Space,
  Radio,
  Cascader,
  Row,
  Col,
  message,
} from 'antd'
import { ButtonSeries, Form, SubTitle, Button, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { FREQUENCY_OPTIONS, OBJTYPE_OPTIONS, assetClassificationSelectedCloumns } from './const'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import CheckAssets from './checkAssets'
import type { AssetClassify, AssetLedger } from '@/api/facility'
import type { MaintenancePlan } from '@/api/facility'
import type { AssetClassifyAssetTree } from '@/hooks/useApi/facility/asset/classify'

const range = (start: number, end: number) => {
  const result: number[] = []
  for (let i = start; i < end; i++) {
    result.push(i)
  }
  return result
}
const searchCategoryName = (
  idArr: number[],
  assetClassifyTree: AssetClassify.ResAssetClassifyTree[],
): string => {
  let tree: AssetClassify.ResAssetClassifyTree[] | undefined = assetClassifyTree
  let name = ''
  for (let idx = 0; idx < idArr.length; idx++) {
    const id = idArr[idx]
    const target: any = tree?.find((item) => item.id === id)
    tree = target?.children
    name = target.label
  }
  return name
}
interface IPorps {
  id?: number
  defaultValues?: MaintenancePlan.ResQueryList
  noEdit?: boolean
}
const CreateForm: React.FC<IPorps> = ({ id, defaultValues, noEdit = false }) => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const { operate } = useParams<{ operate: string }>()
  const [startDate, setStartDate] = useState<string>('')
  const [projectId, setProjectId] = useState<number>()
  const [period, setPeriod] = useState<1 | 2 | 3 | 4 | 5>()
  const [startTime, setStartTime] = useState<Dayjs | null>()
  const [endDate, setEndDate] = useState<string>('')
  const [endTime, setEndTime] = useState<Dayjs | null>()
  const [isAlways, setIsAlways] = useState<boolean>(false)
  const [visible, setVisible] = useState<boolean>(false)
  const [assets, setAssets] = useState<AssetLedger.ResAssetLedgerPage[]>([])
  const [assetsKeys, setAssetsKeys] = useState<number[]>([])

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const {
    AssetClassify: { useAssetClassifyApi },
  } = useApi('Facility')
  const { assetClassifyTree, getAssetClassifyTree } = useAssetClassifyApi()

  const {
    MaintenancePlan: { useMaintenancePlanApi },
  } = useApi('Facility')
  const {
    assetList,
    dispatchAddMaintenancePlan,
    dispatchEditMaintenancePlan,
    queryAssetMaintenancePlan,
  } = useMaintenancePlanApi()

  useEffect(() => {
    getAssetClassifyTree({})
  }, [getAssetClassifyTree])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  useEffect(() => {
    if (!startDate || !endDate) return
    const startVal = dayjs(startDate).valueOf()
    const endVal = dayjs(endDate).valueOf()
    if (startVal > endVal) {
      form.setFieldsValue({
        startDate: dayjs(endDate),
        endDate: dayjs(startDate),
      })
      setStartDate(endDate)
      setEndDate(startDate)
    }
  }, [startDate, endDate, form])
  useEffect(() => {
    if (!startTime || !endTime) return
    const startVal = startTime.valueOf()
    const endVal = endTime.valueOf()
    if (startVal > endVal) {
      form.setFieldsValue({
        startTime: endTime,
        endTime: startTime,
      })
      setStartTime(endTime)
      setEndTime(startTime)
    }
  }, [startTime, endTime, form])
  useEffect(() => {
    if (isAlways) {
      setEndDate('')
      form.setFieldsValue({
        endDate: undefined,
      })
    }
  }, [isAlways, form])
  useEffect(() => {
    if (defaultValues) {
      setProjectId(defaultValues.projectId)
      setPeriod(defaultValues.period)
      form.setFieldsValue({ ...defaultValues, isAlways: [defaultValues?.isAlways ? true : false] })
      setAssets(defaultValues?.assetDeviceRequestList as any)
      setAssetsKeys(
        defaultValues?.assetDeviceRequestList
          ? defaultValues.assetDeviceRequestList.map((item) => item.deviceId)
          : [],
      )
      queryAssetMaintenancePlan({
        projectId: defaultValues.projectId,
        period: defaultValues.period,
      })
    }
  }, [defaultValues, form, queryAssetMaintenancePlan])

  const filterAssetTree = useMemo<AssetClassifyAssetTree[]>(() => {
    function setDisable(target: AssetClassify.ResAssetClassifyTree, arr: number[]): boolean {
      // if (target.level !== 4 && !target.hasChild) return true
      // if (target.level === 4 && !arr.includes(target.id)) return true
      if (!arr.includes(target.id) && !target.hasChild) return true
      return false
    }
    function generateTree(
      data: AssetClassify.ResAssetClassifyTree[],
      target: number[],
    ): AssetClassifyAssetTree[] {
      return data.map((item) => ({
        value: item.id,
        label: item.label,
        code: item.code,
        disabled: setDisable(item, target),
        children: Array.isArray(item.children) ? generateTree(item?.children, target) : [],
      }))
    }
    console.log(assetList)
    return generateTree(assetClassifyTree, assetList)
  }, [assetList, assetClassifyTree])

  const onQueryAsset = useCallback(
    (n, flag: 0 | 1) => {
      if (flag) {
        if (projectId) queryAssetMaintenancePlan({ projectId, period: n })
      } else {
        if (period) queryAssetMaintenancePlan({ projectId: n, period })
      }
      setAssets([])
      form.setFieldsValue({ assetClassification: undefined })
    },
    [period, projectId, queryAssetMaintenancePlan, form],
  )

  const finishAfter = () => {
    form.resetFields()
    navigate(-1)
  }

  const onFinish = (values: any) => {
    console.log('接受表单', values, assets)
    if (values.objType !== 0 && !assets.length) return message.info('选择品类设备')
    const params = {
      ...values,
      projectName: projectOptions.find((item) => item.value === values.projectId)?.label,
      isAlways: values.isAlways?.[0] ? 1 : 0,
      expectWorkingHours: values.expectWorkingHours,
      startDate: dayjs(values.startDate).format('YYYY-MM-DD'),
      endDate: dayjs(values.endDate).format('YYYY-MM-DD'),
      startTime: dayjs(values.startTime).format('HH:mm:ss'),
      endTime: dayjs(values.endTime).format('HH:mm:ss'),
    }
    if (params.isAlways === 1) {
      params.endDate = '2099-12-31'
    }
    if (values.objType === 0) {
      const categoryName = searchCategoryName(values.assetClassification, assetClassifyTree)
      params.assetClassificationId =
        values.assetClassification[values.assetClassification.length - 1]
      params.assetClassification = JSON.stringify(values.assetClassification)
      params.assetClassificationName = categoryName
      delete params.assetDeviceRequestList
    } else {
      const assetDeviceRequestList = assets.map((item) => ({
        // @ts-ignore
        assetClassificationId: item.classificationId || item.assetClassificationId,
        // @ts-ignore
        assetClassificationName: item.classificationName || item.assetClassificationName,
        deviceId: item.id,
        deviceName: item.deviceName,
        deviceNumber: item.deviceNumber,
      }))
      params.assetClassificationName = assetDeviceRequestList?.[0].assetClassificationName
      params.assetClassificationId = assetDeviceRequestList?.[0].assetClassificationId
      params.assetDeviceRequestList = assetDeviceRequestList
      delete params.assetClassification
    }
    console.log('提交表单', params)
    if (id) {
      dispatchEditMaintenancePlan.run({ ...params, id }, finishAfter)
    } else {
      dispatchAddMaintenancePlan.run(params, finishAfter)
    }
  }

  const onConfirm = (values: AssetLedger.ResAssetLedgerPage[]) => {
    console.log('选中资产品类', values, assets)
    setAssets(values)
    setVisible(false)
  }

  const onCancel = () => setVisible(false)

  const disabledDateEnd = useCallback(
    (cur) => {
      if (startDate) {
        return cur < dayjs(startDate).add(1, 'day')
      } else {
        return false
      }
    },
    [startDate],
  )

  const disabledRangeTime = useCallback(() => {
    if (startTime) {
      const startHours = +startTime.format('HH')
      const startMinutes = +startTime.format('mm')
      const disabledHours = () => {
        return range(0, 24).splice(0, startHours)
      }
      const disabledMinutes = (selectedHour: number) => {
        if (startHours === selectedHour) {
          return range(0, 60).splice(0, startMinutes)
        }
        return []
      }
      return { disabledHours, disabledMinutes }
    }
    return {
      disabledHours: () => [],
      disabledMinutes: () => [],
    }
  }, [startTime])

  const onClick = (action: string, record: AssetLedger.ResAssetLedgerPage) => {
    if (action === 'delete') {
      const targetId = record.id
      setAssets((p) => p.filter((item) => item.id !== targetId))
    }
  }

  const [columns] = useColumn({
    _columns: assetClassificationSelectedCloumns,
    actions: ['delete'],
    onClick,
    width: 180,
    fixed: 'right',
    disabled: () => noEdit,
  })

  return (
    <MainWithCard
      noGap
      mainClassName={styles.main}
      card={
        <div className={styles.tool}>
          <SubTitle>
            {`${operate}` === '1' ? '新增' : `${operate}` === '2' ? '编辑' : '查看'}保养计划
          </SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>{noEdit ? '返回' : '取消'}</Button>
            <Button
              disabled={noEdit}
              type="primary"
              onClick={() => form.submit()}
              loading={dispatchAddMaintenancePlan.loading || dispatchEditMaintenancePlan.loading}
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
          layoutMode="vertical"
          style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}
          layout={{ labelCol: { span: 8 }, wrapperCol: { span: 24 } }}
          onFinish={onFinish}
          initialValues={{ objType: 0 }}
        >
          <Card size="small" title="基础设置" bordered={true}>
            <Row justify="space-between">
              <Col span={11}>
                <Form.Item
                  label="项目名称"
                  name="projectId"
                  rules={[{ required: true, message: '请选择项目' }]}
                >
                  <Select
                    disabled={noEdit || `${operate}` === '2'}
                    placeholder="请选择项目"
                    options={projectOptions}
                    onSelect={setProjectId}
                    onChange={(n) => onQueryAsset(n, 0)}
                  />
                </Form.Item>
              </Col>
              <Col span={11}>
                <Form.Item
                  label="保养计划名称"
                  name="planName"
                  rules={[
                    { required: true },
                    { pattern: Regs.cnEnNum, message: '支持中英文及数字' },
                    { max: 30, message: '最长30个字符' },
                  ]}
                >
                  <Input
                    disabled={noEdit}
                    autoComplete="off"
                    maxLength={30}
                    placeholder="请输入保养计划名称"
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row justify="space-between">
              <Col span={11}>
                <Form.Item
                  label="预计工时"
                  name="expectWorkingHours"
                  rules={[
                    { required: true },
                    { pattern: Regs.number, message: '请填写数字' },
                    { max: 9, message: '最长9个字符' },
                    {
                      validator: (_rules: any, value: any) => {
                        if (+value < 0) {
                          return Promise.reject(new Error('预计工时格式不正确'))
                        }
                        return Promise.resolve()
                      },
                    },
                  ]}
                >
                  <Input
                    disabled={noEdit}
                    style={{
                      width: '100%',
                    }}
                    autoComplete="off"
                    maxLength={9}
                    min={0}
                    addonAfter="分"
                    placeholder="请输入预计工时"
                  />
                </Form.Item>
              </Col>
              <Col span={11}>
                <Form.Item
                  label="执行周期"
                  name="period"
                  rules={[{ required: true, message: '请选择执行周期' }]}
                >
                  <Select
                    disabled={noEdit}
                    placeholder="请输入执行周期"
                    options={FREQUENCY_OPTIONS}
                    onSelect={setPeriod}
                    onChange={(n) => onQueryAsset(n, 1)}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row justify="space-between">
              <Col span={11}>
                <Form.Item label="生效周期" labelCol={{ span: 4 }}>
                  <Space>
                    <Form.Item
                      name="startDate"
                      rules={[{ required: true, message: '请选择开始日期' }]}
                    >
                      <DatePicker
                        disabled={noEdit}
                        style={{ width: '200px' }}
                        onChange={(_date, dateString) => setStartDate(dateString)}
                        placeholder="请选择开始日期"
                      />
                    </Form.Item>
                    <Form.Item
                      name="endDate"
                      rules={[{ required: !isAlways, message: '请选择结束日期' }]}
                    >
                      <DatePicker
                        disabled={isAlways || noEdit}
                        onChange={(_date, dateString) => setEndDate(dateString)}
                        disabledDate={disabledDateEnd}
                        style={{ width: '200px' }}
                        placeholder="请选择结束日期"
                      />
                    </Form.Item>
                    <Form.Item name="isAlways" wrapperCol={{ offset: 1 }}>
                      <Checkbox.Group disabled={noEdit} onChange={(e) => setIsAlways(!!e[0])}>
                        <Checkbox value={true}>永不过期</Checkbox>
                      </Checkbox.Group>
                    </Form.Item>
                  </Space>
                </Form.Item>
              </Col>
              <Col span={11}>
                <Form.Item label="执行时间" labelCol={{ span: 4 }}>
                  <Space>
                    <Form.Item
                      name="startTime"
                      rules={[{ required: true, message: '请选择执行开始时间段' }]}
                    >
                      <TimePicker
                        disabled={noEdit}
                        format="HH:mm"
                        onChange={(date) => setStartTime(date)}
                        style={{ width: '200px' }}
                        placeholder="请选择执行开始时间段"
                      />
                    </Form.Item>
                    <Form.Item
                      name="endTime"
                      rules={[{ required: true, message: '请选择执行结束时间段' }]}
                    >
                      <TimePicker
                        disabled={noEdit}
                        disabledTime={disabledRangeTime}
                        format="HH:mm"
                        onChange={(date) => setEndTime(date)}
                        style={{ width: '200px' }}
                        placeholder="请选择执行结束时间段"
                      />
                    </Form.Item>
                  </Space>
                </Form.Item>
              </Col>
            </Row>
          </Card>
          <Card style={{ marginTop: '12px' }} size="small" title="保养对象" bordered={true}>
            <Row justify="space-between">
              <Col span={11}>
                <Form.Item name="objType" label="保养对象" required>
                  <Radio.Group disabled={noEdit} options={OBJTYPE_OPTIONS} />
                </Form.Item>
              </Col>
              <Form.Item noStyle shouldUpdate={(prev, cur) => prev.objType !== cur.objType}>
                {({ getFieldValue }) => {
                  const objType = getFieldValue('objType')
                  if (objType === 0)
                    return (
                      <Col span={11}>
                        <Form.Item
                          name="assetClassification"
                          label="资产品类"
                          rules={[{ required: true, message: '请选择资产品类' }]}
                        >
                          <Cascader
                            disabled={noEdit}
                            allowClear
                            options={filterAssetTree}
                            placeholder="请选择资产品类"
                          />
                        </Form.Item>
                      </Col>
                    )
                  if (objType === 1)
                    return (
                      <Col span={24}>
                        <Button
                          style={{ marginBottom: '10px' }}
                          disabled={noEdit}
                          type="primary"
                          icon="add"
                          onClick={() => {
                            if (!projectId) {
                              message.info('请先选择所属项目')
                              return
                            }
                            setVisible(true)
                            setAssetsKeys(assets.map((item) => item.id))
                          }}
                        >
                          选择
                        </Button>
                        <Table
                          columns={columns}
                          dataSource={assets}
                          rowKey="deviceId"
                          pagination={false}
                          scrollY={'500px'}
                        />
                      </Col>
                    )
                }}
              </Form.Item>
            </Row>
          </Card>
        </Form>
        <CheckAssets
          rowKeys={assetsKeys}
          visible={visible}
          onCancel={onCancel}
          onConfirm={onConfirm}
          projectId={projectId}
          assetClassifyTree={filterAssetTree}
        />
      </div>
    </MainWithCard>
  )
}
export default CreateForm
