import { SubTitle, ButtonSeries, Button, Form, Icon } from '@/components'
import { useParams, useNavigate } from 'react-router-dom'
import MainWithCard from '@/layouts/withCard'
import { Card, Input, Radio, DatePicker, Checkbox, Select, Row, Col, Tag } from 'antd'
import styles from './create.module.less'
import { useEffect, useState } from 'react'
import PersonSelect from '../../../components/PersonSelect'
import { useApi, useLocation } from '@/hooks'
import type { CheckedList } from '../../../components/PersonSelect'
import type { checkedByEmployees } from '@/api/facility/quality/standard'
import type { checkedByrole } from '@/api/facility/quality/standard'
import { Regs } from '@/utils/check'
import dayjs from 'dayjs'
// const moment = require('moment')
interface IProps {
  defaultValues?: any
}
const CreatePlan: React.FC<IProps> = ({ defaultValues }) => {
  const { query } = useLocation()
  const { id } = query
  const navigate = useNavigate()
  const { operate } = useParams<{ operate: string }>()
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const {
    QualityStandard: { useQualityStandardPlanApi },
  } = useApi('Facility')
  const { fetchAddOrUpdateStandardPlan } = useQualityStandardPlanApi()
  const [form] = Form.useForm()
  useEffect(() => {
    const fieldsValue = form.getFieldsValue()
    if (!fieldsValue.checkRange) form.setFieldsValue({ checkRange: 2 })
    if (!fieldsValue.isScoring) form.setFieldsValue({ isScoring: 1 })
    if (!fieldsValue.timeRange) form.setFieldsValue({ timeRange: [dayjs(), null] })
  }, [form])
  const [isAlways, setIsAlways] = useState<boolean>(false) //是否永不过期,0-否,1-是
  const [action, setAction] = useState<string>('') // 记录正在编辑哪一项人员
  const [personList, setPersonList] = useState<CheckedList[]>([])
  const [checkedList, setcheckedList] = useState<CheckedList[]>([]) // 核查人
  const [qualifiedeList, setQualifiedeList] = useState<CheckedList[]>([]) // 完成审阅人
  const [closeList, setCloseList] = useState<CheckedList[]>([]) // 关闭审阅人
  const [showPerson, setShowPerson] = useState(false)
  // 初始 人员
  const onOpenPersonSelect = (_action: string) => {
    setAction(_action)
    switch (_action) {
      case 'checked':
        setPersonList([...checkedList])
        break
      case 'qualified':
        setPersonList([...qualifiedeList])
        break
      case 'close':
        setPersonList([...closeList])
        break
      default:
        setPersonList([])
        break
    }
    setShowPerson(true)
  }
  // 选中人员
  const onPersonSelect = (list: CheckedList[]) => {
    console.log({ list })

    switch (action) {
      case 'checked':
        setcheckedList(list)
        break
      case 'qualified':
        setQualifiedeList(list)
        break
      case 'close':
        setCloseList(list)
        break
      default:
        break
    }
    setShowPerson(false)
  }
  // 移除 人员
  const onDeletePerson = (item: CheckedList, _action: string) => {
    if (_action === 'checked')
      setcheckedList((list) =>
        list.filter((key) => !(key.id === item.id && key.type === item.type)),
      )
    if (_action === 'qualified')
      setQualifiedeList((list) =>
        list.filter((key) => !(key.id === item.id && key.type === item.type)),
      )
    if (_action === 'close')
      setCloseList((list) => list.filter((key) => !(key.id === item.id && key.type === item.type)))
  }
  const onFinish = (values: any) => {
    const [checkedByEmployees, checkedByPosts] = handlePerson(checkedList)
    const [qualifiedReviewers, qualifiedReviewPosts] = handlePerson(qualifiedeList)
    const [closeReviewers, closeReviewPosts] = handlePerson(closeList)
    const params = {
      ...values,
      isAlways,
      project: undefined,
      checkObjects: values.project?.map((item: OptionsType) => ({
        projectId: item.value,
        projectName: item.label,
      })),
      timeRange: undefined,
      startDate: values.timeRange ? values.timeRange?.[0]?.format('YYYY-MM-DD') : undefined,
      endDate:
        !isAlways && values.timeRange?.[1]
          ? values.timeRange?.[1]?.format('YYYY-MM-DD')
          : undefined,
      checkedByEmployees,
      checkedByPosts,
      qualifiedReviewers,
      qualifiedReviewPosts,
      closeReviewers,
      closeReviewPosts,
    }
    console.log('编辑或添加计划', params)
    if (`${operate}` === '4' && id) {
      // 编辑
      fetchAddOrUpdateStandardPlan.run({ ...params, id }, () => {
        navigate('/facilities/quality/standard/plan')
      })
    } else {
      // 新增
      fetchAddOrUpdateStandardPlan.run(params, () => {
        navigate('/facilities/quality/standard/plan')
      })
    }
  }
  useEffect(() => {
    if (`${operate}` !== '4' || !defaultValues) return
    if (defaultValues?.isAlways) setIsAlways(defaultValues?.isAlways)
    if (defaultValues?.checkedList) setcheckedList(defaultValues?.checkedList)
    if (defaultValues?.qualifiedeList) setQualifiedeList(defaultValues?.qualifiedeList)
    if (defaultValues?.closeList) setCloseList(defaultValues?.closeList)
    form.setFieldsValue(defaultValues)
  }, [defaultValues, operate, form])
  return (
    <MainWithCard
      noGap
      mainClassName={styles.main}
      card={
        <div className={styles.tool}>
          <SubTitle>{`${operate}` === '1' ? '新增' : '编辑'}计划管理</SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button
              type="primary"
              onClick={() => form.submit()}
              loading={fetchAddOrUpdateStandardPlan.loading}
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
          onFinish={onFinish}
        >
          <Card size="small" title="计划信息" bordered={true}>
            <Form.Item
              label="计划名称"
              name="planName"
              rules={[
                { required: true, message: '请输入计划名称' },
                { max: 100, message: '不超过100个字符' },
                { pattern: Regs.cnEnNum, message: '不能有空格及特殊字符' },
              ]}
            >
              <Input autoComplete="off" placeholder="请输入计划名称" maxLength={100} />
            </Form.Item>
            <Form.Item
              label="描述"
              name="remark"
              rules={[{ required: false }, { max: 200, message: '不超过200个字符' }]}
            >
              <Input.TextArea placeholder="请输入备注" maxLength={200} rows={6}/>
            </Form.Item>
            <Row>
              <Col span={8}>
                <Form.Item label="核查范围" name="checkRange" rules={[{ required: true }]}>
                  <Radio.Group defaultValue={2} disabled={`${operate}` === '1' ? false : true}>
                    <Radio value={1}>总部</Radio>
                    <Radio value={2}>项目</Radio>
                  </Radio.Group>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="是否计分" name="isScoring" rules={[{ required: true }]}>
                  <Radio.Group defaultValue={1} disabled={`${operate}` === '1' ? false : true}>
                    <Radio value={0}>是</Radio>
                    <Radio value={1}>否</Radio>
                  </Radio.Group>
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item label="核查对象" name="project" rules={[{ required: true }]}>
                  <Select
                    mode="multiple"
                    maxTagCount={1}
                    maxTagTextLength={5}
                    labelInValue
                    options={projectOptions}
                    placeholder="请选择核查对象"
                    style={{ width: 180 }}
                    optionFilterProp="label"
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row align={'bottom'}>
              <Form.Item
                label="起止时间"
                name="timeRange"
                required={!isAlways}
                rules={[
                  {
                    validator: (_rules: any, value: any[] | null) => {
                      if (isAlways) return Promise.resolve()
                      if (value !== null) {
                        if (value.includes(null))
                          return Promise.reject(new Error('请选择完整时间范围'))
                        return Promise.resolve()
                      } else {
                        return Promise.reject(new Error('请选择完整时间范围'))
                      }
                    },
                  },
                ]}
                style={{ marginBottom: 0 }}
                labelCol={{ span: 8 }}
              >
                <DatePicker.RangePicker
                  disabled={isAlways}
                  style={{ width: 260 }}
                  disabledDate={(cur) => cur < dayjs().startOf('day')}
                  placeholder={['请选择开始日期', '请选择结束日期']}
                />
              </Form.Item>
              <Checkbox.Group
                value={[+isAlways]}
                style={{
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  marginLeft: '10px',
                }}
                onChange={([is]) => setIsAlways(!!is)}
              >
                <Checkbox value={1}>永不过期</Checkbox>
              </Checkbox.Group>
            </Row>
          </Card>
          <Card size="small" title="人员信息" bordered={true} style={{ marginTop: '20px' }}>
            <Form.Item
              label="核查人"
              required
              name="checked"
              labelCol={{ span: 4 }}
              rules={[
                {
                  validator: () => {
                    if (checkedList.length === 0) {
                      return Promise.reject(new Error('请选择核查人'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
            >
              <Row>
                <Col span={5}>
                  <a onClick={() => onOpenPersonSelect('checked')} style={{ marginLeft: 20 }}>
                    选择
                  </a>
                </Col>
                <Col span={15}>
                  {checkedList.map((item) => (
                    <Tag
                      key={`${item.type}-${item.id}`}
                      closable
                      onClose={() => onDeletePerson(item, 'checked')}
                      color="blue"
                      style={{ marginBottom: 10 }}
                      icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
                    >
                      {item.name}
                    </Tag>
                  ))}
                </Col>
              </Row>
            </Form.Item>
            <Form.Item
              label="完成审阅人"
              required
              name="qualified"
              labelCol={{ span: 4 }}
              rules={[
                {
                  validator: () => {
                    if (qualifiedeList.length === 0) {
                      return Promise.reject(new Error('请选择完成审阅人'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
            >
              <Row>
                <Col span={5}>
                  <a onClick={() => onOpenPersonSelect('qualified')} style={{ marginLeft: 20 }}>
                    选择
                  </a>
                </Col>
                <Col span={15}>
                  {qualifiedeList.map((item) => (
                    <Tag
                      key={`${item.type}-${item.id}`}
                      closable
                      onClose={() => onDeletePerson(item, 'qualified')}
                      color="blue"
                      style={{ marginBottom: 10 }}
                      icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
                    >
                      {item.name}
                    </Tag>
                  ))}
                </Col>
              </Row>
            </Form.Item>
            <Form.Item
              label="关闭审阅人"
              required
              name="close"
              labelCol={{ span: 4 }}
              rules={[
                {
                  validator: () => {
                    if (closeList.length === 0) {
                      return Promise.reject(new Error('请选择消息接收人'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
            >
              <Row>
                <Col span={5}>
                  <a onClick={() => onOpenPersonSelect('close')} style={{ marginLeft: 20 }}>
                    选择
                  </a>
                </Col>
                <Col span={15}>
                  {closeList.map((item) => (
                    <Tag
                      key={`${item.type}-${item.id}`}
                      closable
                      onClose={() => onDeletePerson(item, 'close')}
                      color="blue"
                      style={{ marginBottom: 10 }}
                      icon={<Icon size={12} name={item.type === 'employee' ? 'user2' : 'post2'} />}
                    >
                      {item.name}
                    </Tag>
                  ))}
                </Col>
              </Row>
            </Form.Item>
          </Card>
        </Form>
      </div>
      <PersonSelect
        visible={showPerson}
        onCancel={() => setShowPerson(false)}
        onSubmit={onPersonSelect}
        selectedList={personList}
      />
    </MainWithCard>
  )
}
function handlePerson(personList: CheckedList[]): [checkedByEmployees[], checkedByrole[]] {
  const arr: [checkedByEmployees[], checkedByrole[]] = [[], []]
  personList.forEach((item) => {
    if (item.type === 'employee') arr[0].push({ employeeId: item.id, employeeName: item.name })
    if (item.type === 'role') arr[1].push({ roleId: item.id, roleName: item.name })
  })
  return arr
}
export default CreatePlan
