/*
 * @Author: linqibin
 * @Date: 2022-02-21 15:54:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 09:53:20
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import MainWithCard from '@/layouts/withCard'
import { Button, Form, Select, Back } from '@/components'
import { Col, DatePicker, Input, message, Row } from 'antd'
// import { history } from 'umi'
import Title from '../title'
import { useApi } from '@/hooks'
import { _packageBase } from '../const'
import dayjs from 'dayjs'
import Check from '@/utils/check'
import { useEndTime } from '../hooks'
import CarInfo from './car'
import styles from './index.module.less'
import type { CarRefType } from './car'
import type { PackageListType, MiddleUserType } from '@/api/community/park/card'
import { useNavigate } from 'react-router-dom'

const CardIssue: React.FC = () => {
  const { useFetchProjectOptionsApi, useFetchConstantsApi, useFetchParkingOptionsApi } =
    useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { fetchParkingOptions, parkingOptions } = useFetchParkingOptionsApi()
  const { useParkCardPackageApi, useParkCardRegisterApi } = useApi('ParkCard')
  const { fetchPackageOptions, packageOptions, setPackageOptions } = useParkCardPackageApi()
  const { fetchMiddleUser, userList, dispatchAddCard, addLoading } = useParkCardRegisterApi()
  const { fetchConstants, constants: PayTypes } = useFetchConstantsApi()

  const [form] = Form.useForm()
  const carRef = useRef<CarRefType>(null)

  const navigate = useNavigate()

  const [packageInfo, setPackageInfo] = useState<PackageListType>()
  const [projectId, setProjectId] = useState<number>()
  const [userInfo, setUserInfo] = useState<MiddleUserType>()
  const [quantity, setQuantity] = useState<number>(1)
  const [startTime, setStartTime] = useState(dayjs(new Date()))

  const tranAmount = useMemo(() => {
    if (!packageInfo) {
      return 0
    }
    return quantity * packageInfo.packagePrice
  }, [packageInfo, quantity])

  const [endTime] = useEndTime({
    startTime: startTime ? dayjs(startTime).format('YYYY/MM/DD') : '',
    packageBase: packageInfo?.packageBase,
    packageCycle: packageInfo?.packageCycle,
    quantity,
  })

  const handleChangeProject = useCallback(
    (v) => {
      setProjectId(v)
      fetchParkingOptions({ projectIds: [v] })
      form.setFieldsValue({
        parkLotId: undefined,
        packageId: undefined,
      })
      setPackageInfo(undefined)
      setPackageOptions([])
    },
    [fetchParkingOptions, form, setPackageOptions],
  )

  const handleChangeParkingLot = useCallback(
    (v) => {
      form.setFieldsValue({ packageId: undefined })
      setPackageInfo(undefined)
      if (projectId) {
        fetchPackageOptions({ parkingLotId: v, projectId })
      }
    },
    [fetchPackageOptions, form, projectId],
  )

  const handleChangeUser = useCallback((_v, opt) => {
    console.log(opt)
    setUserInfo(opt.data)
  }, [])

  const handleSubmit = useCallback(
    (values) => {
      if (!carRef.current) {
        return
      }
      const { selectedCar } = carRef.current
      if (!selectedCar?.length) {
        message.info('请添加车辆')
        return
      }
      const params = {
        ...values,
        carId: selectedCar[0].id,
        startTime: dayjs(values.startTime).format('YYYY-MM-DD'),
        projectId: undefined,
      }
      dispatchAddCard(params, () => {
        navigate('/community/park-card-register')
      })
    },
    [dispatchAddCard, navigate],
  )

  const handleReset = useCallback(() => {
    form.resetFields()
    setPackageInfo(undefined)
    setProjectId(undefined)
    setUserInfo(undefined)
    setQuantity(0)
    carRef.current?.reset()
  }, [form])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    fetchConstants({
      constantsType: 'parking_payment.pay_type',
    })
  }, [fetchConstants])

  useEffect(() => {
    fetchMiddleUser()
  }, [fetchMiddleUser])

  return (
    <MainWithCard
      noGap={true}
      card={
        <div className={styles.tool}>
          <Back text="月卡开卡" dir="rtl" />
          <div className={styles['button-group']}>
            <Button onClick={handleReset}>重置</Button>
            <Button
              type="primary"
              icon="submit"
              loading={addLoading}
              onClick={() => {
                form.submit()
              }}
            >
              提交
            </Button>
          </div>
        </div>
      }
    >
      <div className={styles.content}>
        <Form form={form} onFinish={handleSubmit}>
          <Title>用户信息</Title>
          <Row>
            <Col span={8}>
              <Form.Item
                label="用户姓名"
                colon={false}
                name="middleUserId"
                rules={[{ required: true }]}
                labelCol={{ span: 6 }}
                wrapperCol={{ span: 12 }}
              >
                <Select
                  showSearch
                  placeholder="输入姓名"
                  suffixIcon={null}
                  optionFilterProp="children"
                  notFoundContent={null}
                  onChange={handleChangeUser}
                  style={{ width: 370 }}
                >
                  {userList.map((item) => (
                    <Select.Option value={item.userId} key={item.userId} data={item}>
                      {item.userName}&nbsp;&nbsp;{item.userMobile}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={2} />
            <Col span={22}>
              {userInfo && (
                <div className={styles.card}>
                  <div className={styles.row}>
                    <div className={styles.col}>
                      <span>
                        用户姓名：<i>{userInfo.userName}</i>
                      </span>
                      <span>
                        证件类型：<i>{userInfo.userCertificateTypeName}</i>
                      </span>
                    </div>
                    <div className={styles.col}>
                      <span>
                        性别：<i>{userInfo.genderName}</i>
                      </span>
                      <span>
                        证件号码：<i>{userInfo.userCertificateCode}</i>
                      </span>
                    </div>
                    <div className={styles.col}>
                      <span>
                        手机号码：<i>{userInfo.userMobile}</i>
                      </span>
                      <span>
                        关联房产：
                        <i>
                          {userInfo.userOrgName}
                          {userInfo.userBuildingName}
                          {userInfo.userHouseName}
                        </i>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </Col>
          </Row>
          <Title>月卡办理</Title>
          <Row>
            <Col span={8}>
              <Form.Item
                label="所属项目"
                name="projectId"
                rules={[{ required: true, message: '请选择项目' }]}
                labelCol={{ span: 6 }}
                wrapperCol={{ span: 17 }}
                colon={false}
              >
                <Select
                  placeholder="请选择项目"
                  onChange={handleChangeProject}
                  options={projectOptions}
                  showSearch
                  optionFilterProp="label"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="停靠车场"
                name="parkLotId"
                rules={[{ required: true, message: '请选择停靠车场' }]}
                labelCol={{ span: 7 }}
                wrapperCol={{ span: 17 }}
                colon={false}
              >
                <Select placeholder="请选择停靠车场" onChange={handleChangeParkingLot}>
                  {parkingOptions.map((item) => (
                    <Select.Option key={item.code} value={item.parkingLotId}>
                      {item.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="购买数量"
                name="quantity"
                initialValue={1}
                rules={[
                  { required: true, message: '' },
                  {
                    validator: (_rules: any, value: string) => {
                      if (!value) {
                        return Promise.reject(new Error('请输入购买数量'))
                      }
                      if (!Check.isInteger(value) || +value === 0) {
                        return Promise.reject(new Error('请输入正整数'))
                      }
                      if (packageInfo?.maxNum && packageInfo.maxNum < +value) {
                        return Promise.reject(new Error('购买数量不可超过最大可购数量'))
                      }
                      return Promise.resolve()
                    },
                  },
                ]}
                labelCol={{ span: 7 }}
                wrapperCol={{ span: 17 }}
                colon={false}
              >
                <Input
                  onChange={({ target }) => {
                    const { value } = target
                    if (!value) {
                      setQuantity(0)
                      return
                    }
                    if (!Number.isNaN(+value)) {
                      setQuantity(+value)
                    }
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="月卡套餐"
                name="packageId"
                rules={[{ required: true, message: '请选择月卡套餐' }]}
                labelCol={{ span: 6 }}
                wrapperCol={{ span: 17 }}
                colon={false}
              >
                <Select
                  placeholder="请选择月卡套餐"
                  onChange={(_e, options: any) => {
                    // console.log(options)
                    setPackageInfo(options.data)
                  }}
                >
                  {packageOptions.map((item) => (
                    <Select.Option key={item.id} value={item.id} data={item}>
                      {item.packageName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="生效日期"
                required
                labelCol={{ span: 7 }}
                wrapperCol={{ span: 17 }}
                colon={false}
              >
                <Form.Item
                  noStyle
                  name="startTime"
                  rules={[{ required: true, message: '请选择生效日期' }]}
                  initialValue={dayjs(new Date())}
                >
                  <DatePicker
                    style={{ width: '100%' }}
                    onChange={setStartTime as any}
                    format="YYYY/MM/DD"
                    allowClear={false}
                  />
                </Form.Item>
                <Form.Item noStyle>
                  <span className={styles['date-extra']}> 结束日期：{endTime}</span>
                </Form.Item>
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={2} />
            <Col span={22}>
              {packageInfo && (
                <div className={styles.card}>
                  <div className={styles.package}>
                    <div className={styles.top}>
                      <div className={styles.col}>
                        <span>充值基数：</span>
                        <i>{_packageBase(packageInfo.packageBase)}</i>
                      </div>
                      <div className={styles.col}>
                        <span>基数价格：</span>
                        <i>{packageInfo.packagePrice}元</i>
                      </div>
                      <div className={styles.col}>
                        <span>最大可购数量：</span>
                        <i>{packageInfo.maxNum}</i>
                      </div>
                    </div>
                    <div className={styles.bottom}>
                      <span>适用车场：</span>
                      <i>{packageInfo.parkNames?.split(',').join('，')}</i>
                    </div>
                  </div>
                </div>
              )}
            </Col>
          </Row>
          <CarInfo ref={carRef} userInfo={userInfo} projectId={projectId} />
          <Title style={{ paddingTop: 34 }}>缴费</Title>

          <div className={styles.pay}>
            <div className={styles.balance}>
              <span>
                <i className={styles.label}>应付金额</i>
                <i className={styles.sum}>
                  {tranAmount}
                  <i className={styles.yuan}>元</i>
                </i>
              </span>
              <span>
                <i className={styles.label}>优惠金额</i>
                <i className={styles.value}>0.00元</i>
              </span>
            </div>
            <Row className={styles['pay-form']}>
              <Col span={12}>
                <Form.Item
                  label="支付方式"
                  name="payType"
                  rules={[{ required: true, message: '请选择支付方式' }]}
                  labelCol={{ span: 7 }}
                  wrapperCol={{ span: 15 }}
                >
                  <Select placeholder="请选择支付方式">
                    {PayTypes.map((item) => (
                      <Select.Option key={item.code} value={item.code}>
                        {item.name}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="实付金额"
                  labelCol={{ span: 7 }}
                  wrapperCol={{ span: 15 }}
                  required
                  name="cashAmount"
                  rules={[
                    { required: true, message: '' },
                    {
                      validator: (_rules: any, value: any) => {
                        if (!value) {
                          return Promise.reject(new Error('请输入实付金额'))
                        } else if (+value !== +tranAmount) {
                          return Promise.reject(new Error('实付金额与应付金额不一致'))
                        }
                        return Promise.resolve()
                      },
                    },
                  ]}
                >
                  <Input placeholder="请输入实付金额" />
                </Form.Item>
              </Col>
            </Row>
          </div>
        </Form>
      </div>
    </MainWithCard>
  )
}
export default CardIssue
