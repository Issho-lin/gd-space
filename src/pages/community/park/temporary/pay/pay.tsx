/*
 * @Author: liuyue
 * @Date: 2022-03-02 10:01:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 16:16:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Button, PlateInput, FuncButton } from '@/components'
import { Select, Row, Col, Input } from 'antd'
import { useApi } from '@/hooks'
import { useCallback, useState, useEffect, useMemo } from 'react'
import styles from './pay.module.less'
import cx from 'classnames'

const Pay: React.FC<{ projectOptions: any[]; setUpdata: any }> = ({
  projectOptions,
  setUpdata,
}) => {
  // const [size] = useResize()
  const { useTempChargeAPi, useTempChargeSaveApi } = useApi('ParkLot')
  const { tempChargeInfo, fetchTempChargeInfo, loading } = useTempChargeAPi()
  const { dispatchTempChargeSave } = useTempChargeSaveApi()

  const [filters, setFilters] = useState({})

  const [showResult, setShowResult] = useState(false)

  const [form] = Form.useForm()
  const [payForm] = Form.useForm()

  const payInfo = useMemo(() => {
    return {
      tranAmount: tempChargeInfo?.tranAmount
        ? parseFloat(tempChargeInfo.tranAmount).toFixed(2)
        : '0.00',
      deductedAmount: tempChargeInfo?.deductedAmount
        ? parseFloat(tempChargeInfo.deductedAmount).toFixed(2)
        : '0.00',
      cashAmount: tempChargeInfo?.cashAmount
        ? parseFloat(tempChargeInfo.cashAmount).toFixed(2)
        : '0.00',
      inTime: tempChargeInfo?.inTime || '--',
      inLaneName: tempChargeInfo?.inLaneName || '--',
    }
  }, [tempChargeInfo])

  //实付金额校验规则
  const validator = useCallback(
    (_rules: any, value: any) => {
      if (!value) {
        return Promise.reject(new Error('请输入实收金额'))
      }
      if (parseFloat(value) !== parseFloat(payInfo.cashAmount)) {
        return Promise.reject(new Error(`请输入正确的实收金额数:${payInfo.cashAmount}`))
      }

      return Promise.resolve()
    },
    [payInfo.cashAmount],
  )

  //获取缴费信息
  const fetchInfo = useCallback(() => {
    fetchTempChargeInfo(
      {
        ...filters,
      },
      () => {
        //成功
        setShowResult(true)
        payForm.resetFields()
      },
      () => {
        //失败
        setShowResult(false)
        payForm.resetFields()
      },
    )
  }, [fetchTempChargeInfo, filters, payForm])

  useEffect(() => {
    if (JSON.stringify(filters) === '{}') return
    fetchInfo()
  }, [fetchInfo, filters])

  //查询缴费金额成功
  const onSearchPayNum = useCallback((values) => {
    setFilters(values)
  }, [])

  //查询缴费金额失败
  const onSearchPayNumFailed = useCallback(() => {
    setShowResult(false)
    payForm.resetFields()
  }, [payForm])

  //确认缴费
  const handlePay = useCallback(
    (values) => {
      tempChargeInfo.plate = tempChargeInfo.plate.toLocaleUpperCase()
      dispatchTempChargeSave({ ...tempChargeInfo, ...values }, () => {
        setShowResult(false)
        payForm.resetFields()

        setUpdata(true)

        setTimeout(() => {
          setUpdata(false)
        }, 1000)
      })
    },
    [dispatchTempChargeSave, payForm, setUpdata, tempChargeInfo],
  )

  return (
    <>
      <div className={styles.pay}>
        <div className={styles.filter}>
          <Form
            form={form}
            width="100%"
            layoutMode="inline"
            onFinish={onSearchPayNum}
            onFinishFailed={onSearchPayNumFailed}
          >
            <Form.Item
              name="projectId"
              label="项目名称"
              rules={[{ required: true, message: '请选择项目' }]}
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 16 }}
              style={{ marginRight: '8%' }}
            >
              <Select options={projectOptions} style={{ width: '100%' }} placeholder="选择项目" />
            </Form.Item>
            <Form.Item
              name="plate"
              label="车牌号码"
              rules={[{ required: true }]}
              labelCol={{ span: 8 }}
              wrapperCol={{ span: 16 }}
            >
              <PlateInput placeholder="输入车牌号，查询付款金额" style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item>
              <Button
                type="primary"
                onClick={() => {
                  form.submit()
                }}
                icon="search"
                style={{ marginLeft: 4 }}
                loading={loading}
              >
                查询金额
              </Button>
            </Form.Item>
          </Form>
        </div>
        <div className={cx(styles.result, { [styles.hide]: !showResult })}>
          <div className={styles.row} style={{ height: '211px' }}>
            <div className={styles.col}>
              <div className={styles.payNum}>
                <div className={styles.label}>应付金额: </div>
                <span className={styles.cashAmount}>¥{payInfo.cashAmount}</span>
                <div className={styles.item}>
                  <span className={styles.label}>优惠金额：</span>
                  <span className={styles.value}>¥{payInfo.deductedAmount}</span>
                </div>
                <div className={styles.rules}>收费标准？</div>
              </div>
            </div>
            <div className={styles.col}>
              <div className={styles.mainInfo}>
                <Form form={payForm} width="auto" onFinish={handlePay}>
                  <Row>
                    <Col span={8}>
                      <div className={styles.item}>
                        <span className={styles.label}>停车费用：</span>
                        <span className={styles.value}>¥{payInfo.tranAmount}</span>
                      </div>
                    </Col>
                    <Col span={8}>
                      <div className={styles.item}>
                        <span className={styles.label}>入场时间：</span>
                        <span className={styles.value}>{payInfo.inTime}</span>
                      </div>
                    </Col>
                    <Col span={8}>
                      <div className={styles.item}>
                        <span className={styles.label}>入场通道：</span>
                        <span className={styles.value}>{payInfo.inLaneName}</span>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={8}>
                      <Form.Item
                        name="payType"
                        label="支付方式"
                        rules={[{ required: true, message: '请选择支付方式' }]}
                        className={styles['pay-form-item']}
                      >
                        <Select placeholder="请选择" style={{ width: '90%' }} allowClear>
                          <Select.Option value="1">微信</Select.Option>
                          <Select.Option value="2">支付宝</Select.Option>
                          <Select.Option value="3">现金</Select.Option>
                          <Select.Option value="4">其他</Select.Option>
                        </Select>
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        name="cashAmount"
                        label="实收金额"
                        rules={[{ required: true, validator }]}
                        className={styles['pay-form-item']}
                      >
                        <Input placeholder="请输入" style={{ width: '90%' }} allowClear />
                      </Form.Item>
                    </Col>
                  </Row>
                </Form>
                <Row>
                  <FuncButton
                    code={['pay']}
                    render={{
                      pay: (
                        <Button
                          type="primary"
                          icon="rmb2"
                          onClick={() => {
                            payForm.submit()
                          }}
                        >
                          确定缴费
                        </Button>
                      ),
                    }}
                  />
                </Row>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.divider} />
    </>
  )
}
export default Pay
