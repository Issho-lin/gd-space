import { useEffect, useState } from 'react'
import styles from './create.module.less'
import { Regs } from '@/utils/check'
import { useParams, useNavigate } from 'react-router-dom'
import type { RadioChangeEvent } from 'antd'
import MainWithCard from '@/layouts/withCard'
import { PERSON_TYPE_OPTIONS } from '../const'
import { Card, Input, Radio, Row, Space, Col, Tag, Divider, message } from 'antd'
import { ButtonSeries, Form, SubTitle, Button, Icon, Table } from '@/components'
import PersonSelect from './PersonSelect'
import type { CheckedPointList } from './PointSelect'
import PointSelect from './PointSelect'
import type { CheckedList } from './PersonSelect'
import { useApi, useColumn } from '@/hooks'
import type { InspectionPath } from '@/api/facility'
interface IProps {
  defaultVal?: InspectionPath.ResQueryInspectionPath
}
const CreateForm: React.FC<IProps> = ({ defaultVal }) => {
  const navigate = useNavigate()
  const [form] = Form.useForm()
  const { operate } = useParams<{ operate: string }>()
  const [radioVal, setRadioVal] = useState<boolean>(false)
  const [personList, setPersonList] = useState<CheckedList[]>([])
  const [pointList, setPointList] = useState<CheckedPointList[]>([])
  const [visiblePerson, setVisiblePerson] = useState<boolean>(false)
  const [visiblePoint, setVisiblePoint] = useState<boolean>(false)
  const [firstItem, setFirstItem] = useState<CheckedPointList>()
  const [lastItem, setLastItem] = useState<CheckedPointList>()
  useEffect(() => {
    if (!defaultVal) return
    form.setFieldsValue({ ...defaultVal })
    setRadioVal(defaultVal.visibleRange === 2)
    const defaultPersonList = defaultVal.inspectionPathVisibleRanges.map((item) => ({
      userId: item.userId,
      type: item.mgrDimension === 1 ? 'employee' : 'role',
      key: item.mgrDimension === 1 ? `employee_${item.employeeId}` : `role_${item.postId}`,
      name: item.mgrDimension === 1 ? item.employeeName : item.postName,
      id: item.mgrDimension === 1 ? item.employeeId : item.postId,
      _id: item.id,
      pathId: item.pathId,
      code: item.mgrDimension === 1 ? item.employeeCode : item.postId,
    }))
    setPersonList(defaultPersonList as CheckedList[])
    const defaultPointList = defaultVal.inspectionPathPoints.map((item) => ({
      pointId: item.pointId,
      id: item.pointId,
      pointName: item.pointName,
      name: item.pointName,
      key: item.pointId + '_' + item.pointType,
      pointType: item.pointType,
      pointCode: item.pointCode,
      classificationId: item.classificationId,
      _id: item.id,
      pathId: item.pathId,
      orderNum: item.orderNum,
    }))
    setPointList(
      defaultPointList.sort((cur, next) => cur.orderNum - next.orderNum) as CheckedPointList[],
    )
  }, [defaultVal, form])
  useEffect(() => {
    setFirstItem(pointList?.[0])
    setLastItem(pointList?.[pointList.length - 1])
  }, [pointList])
  const onRangeChange = ({ target: { value } }: RadioChangeEvent) => setRadioVal(value === 2)
  const onClickAdd = () => setVisiblePerson(true)
  const onClickCheckPoint = () => setVisiblePoint(true)
  const onCloseTag = (key: string) => {
    setPersonList((p) => p.filter((item) => item.key !== key))
  }
  const onCancelPerson = () => setVisiblePerson(false)
  const onCancelPoint = () => setVisiblePoint(false)
  const {
    InspectionPath: { useInspectionPathApi },
  } = useApi('Facility')
  const { addOrUpdataInspectionPath } = useInspectionPathApi()
  const onFinish = (values: any) => {
    if (!pointList.length) return message.info('请选择巡检点')
    const inspectionPathVisibleRanges = personList.map((item) => {
      if (item.type === 'role') {
        return {
          id: item._id,
          mgrDimension: 2,
          postId: item.id,
          postName: item.name,
          pathId: item?.pathId,
        }
      }
      if (item.type === 'employee') {
        return {
          id: item._id,
          mgrDimension: 1,
          employeeCode: item.code,
          employeeId: item.id,
          employeeName: item.name,
          userId: item.userId,
          pathId: item?.pathId,
        }
      }
    })
    const inspectionPathPoints = pointList.map((item, idx) => ({
      id: item?._id ? item._id : 0,
      orderNum: idx,
      pointId: item.pointId,
      pointCode: item.pointCode,
      pointName: item.pointName,
      pointType: item.pointType,
      classificationId: item.classificationId,
    }))
    const params = {
      ...values,
      status: defaultVal?.status ? defaultVal?.status : 0,
      inspectionPathVisibleRanges,
      inspectionPathPoints,
      id: defaultVal?.id,
    }
    console.log('createOrUpdate', params)
    addOrUpdataInspectionPath.run(params, () => {
      form.resetFields()
      navigate(-1)
    })
  }
  const onFinishPerson = (values: CheckedList[]) => {
    setVisiblePerson(false)
    setPersonList(values)
  }
  const onFinishPoint = (values: CheckedPointList[]) => {
    setVisiblePoint(false)
    setPointList(values)
  }
  // 巡检点顺序切换
  const onMove = (target: CheckedPointList, type: 'up' | 'down') => {
    // 进行交换的idx
    const idx = pointList.findIndex((item) => item === target)
    const _item = pointList.splice(idx, 1)
    if (type === 'up') {
      pointList.splice(idx - 1, 0, ..._item)
    } else {
      pointList.splice(idx + 1, 0, ..._item)
    }
    setPointList((p) => [...p])
  }
  const [columns] = useColumn({
    _columns: [
      {
        key: 'pointName',
        title: '巡检点',
      },
    ],
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 140,
    onClick: (action: string, record: CheckedPointList) => {
      if (action !== 'delete') return
      const idx = pointList.findIndex((item) => item === record)
      pointList.splice(idx, 1)
      setPointList((p) => [...p])
    },
    renderCustom: {
      edit: (record) => (
        <Space size="small">
          <a
            style={record === firstItem ? { pointerEvents: 'none', color: '#BBCBE5' } : {}}
            onClick={() => onMove(record, 'up')}
          >
            上移
          </a>
          <Divider type="vertical" />
          <a
            style={record === lastItem ? { pointerEvents: 'none', color: '#BBCBE5' } : {}}
            onClick={() => onMove(record, 'down')}
          >
            下移
          </a>
        </Space>
      ),
    },
  })
  return (
    <MainWithCard
      noGap
      mainClassName={styles.main}
      card={
        <div className={styles.tool}>
          <SubTitle>{`${operate}` === '1' ? '新增' : '编辑'}巡检路线</SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button type="primary" onClick={() => form.submit()} loading={addOrUpdataInspectionPath.loading}>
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
          initialValues={{ visibleRange: 1 }}
        >
          <Card size="small" title="基础信息" bordered={true}>
            <Form.Item
              name="pathName"
              label="巡检路线名称"
              rules={[
                { required: true },
                { pattern: Regs.cnEnNum, message: '仅限中英文及数字' },
                { max: 30, message: '最长30个字符' },
              ]}
            >
              <Input
                autoComplete="off"
                placeholder="请输入巡检路线名称"
                maxLength={30}
                style={{ width: '400px' }}
              />
            </Form.Item>
            <Space align="center">
              <Form.Item
                name="visibleRange"
                label="范围"
                rules={[{ required: true, message: '可见范围必填项' }]}
                wrapperCol={{ span: 24 }}
                style={{ width: '235px' }}
              >
                <Radio.Group options={PERSON_TYPE_OPTIONS} onChange={onRangeChange} />
              </Form.Item>
              {radioVal && <a style={{ display: 'inline-block', paddingTop: 6 }} onClick={onClickAdd}>新增</a>}
            </Space>
            <Row style={{ marginBottom: personList.length ? '24px' : 0 }}>
              <Col>
                {personList.map((item) => (
                  <Tag
                    key={item.key}
                    icon={<Icon size={12} name={item.type === 'role' ? 'post2' : 'user2'} />}
                    color="blue"
                    style={{ marginBottom: '6px' }}
                    closable
                    onClose={() => onCloseTag(item.key)}
                  >
                    {item.name}
                  </Tag>
                ))}
              </Col>
            </Row>
            <Form.Item
              label="说明"
              name="statement"
              rules={[
                { pattern: Regs.cnEnNum, message: '仅限中英文及数字' },
                { max: 100, message: '最长100个字符' },
              ]}
            >
              <Input.TextArea rows={6} maxLength={100} showCount />
            </Form.Item>
          </Card>
          <Card
            style={{ marginTop: '12px' }}
            size="small"
            title="巡检点"
            bordered={true}
            extra={<a onClick={onClickCheckPoint}>选择</a>}
          >
            <Table
              rowKey="id"
              columns={columns}
              dataSource={pointList}
              pagination={false}
              scrollY={'500px'}
            />
          </Card>
        </Form>
      </div>
      <PersonSelect
        visible={visiblePerson}
        onCancel={onCancelPerson}
        onSubmit={onFinishPerson}
        selectedList={personList}
      />
      <PointSelect
        visible={visiblePoint}
        onCancel={onCancelPoint}
        onSubmit={onFinishPoint}
        selectedList={pointList}
      />
    </MainWithCard>
  )
}
export default CreateForm
