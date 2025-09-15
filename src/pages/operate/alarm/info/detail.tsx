/*
 * @Author: linqibin
 * @Date: 2022-04-19 16:39:34
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-09 17:57:12
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import {
  Button,
  Drawer,
  Form,
  FuncButton,
  Icon,
  PreviewImg,
  Select,
  TdWithCopy,
} from '@/components'
import cx from 'classnames'
import { useApi } from '@/hooks'
import Trace from '../../../community/security/monitor/screen/trace'
import { Carousel, Col, Input, Row } from 'antd'
import { HandleOptions, detailType, detailMap } from './const'
// import { useModel } from 'umi'
import styles from './detail.module.less'
import { useUserStore } from '@store/user'

type PropsType = {
  visible: boolean
  onClose?: () => void
  info?: any
  onHandleSuccess?: () => void
}

const Detail: React.FC<PropsType> = ({ visible, onClose, info, onHandleSuccess }) => {
  const { useFetchAlarmDetailApi, useUpdateAlarmApi } = useApi('AlarmManage')

  const { alarmDetail, fetchAlarmDetail } = useFetchAlarmDetailApi()
  const { updateAlarm } = useUpdateAlarmApi()

  // const { userInfo } = useModel('useUser')
  const userInfo = useUserStore(state => state.userInfo)

  const [form] = Form.useForm()

  const [showTrace, setShowTrace] = useState(false)
  const [isHandle, setIsHandle] = useState(false)

  const onConfirm = useCallback(() => {
    // setIsHandle(false)
    form.submit()
  }, [form])

  const onHandle = useCallback(() => {
    setIsHandle(true)
  }, [])

  const onFinish = useCallback(
    (v) => {
      if (!info.id) {
        return
      }
      updateAlarm(
        {
          id: info.id,
          ...v,
        },
        () => {
          setIsHandle(false)
          fetchAlarmDetail({ tableName: info.tableName, tableId: info.tableId, id: info.id })
          onHandleSuccess?.()
        },
      )
    },
    [fetchAlarmDetail, info.id, info.tableId, info.tableName, onHandleSuccess, updateAlarm],
  )

  useEffect(() => {
    if (!info.id) {
      return
    }
    fetchAlarmDetail({ tableName: info.tableName, tableId: info.tableId, id: info.id })
  }, [fetchAlarmDetail, info])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setIsHandle(false)
    }
  }, [form, visible])

  const [isDisable, setIsDisable] = useState(false)
  const handleChange = useCallback(
    (value) => {
      setIsDisable(value === 1)

      if (value === 1) {
        form.setFieldsValue({ handlingStatus: value, handlingDesc: '' })
      }
    },
    [form],
  )

  return (
    <>
      <Drawer
        visible={visible}
        title={detailType[info.tableName] + '详情'}
        width={750}
        onClose={onClose}
      >
        <div className={styles.content}>
          {info.tableName === 'video_security_event' && (
            <div className={styles.content}>
              <div className={styles.basic}>
                <div className={styles['basic-item']}>
                  <label>告警类型：</label>
                  <span className={styles['event-name']}>{alarmDetail?.alarmTypeName || '--'}</span>
                </div>
                <div className={styles['basic-item']}>
                  <label>项目名称：</label>
                  <span className="text-over-ellipsis">
                    <TdWithCopy padding={0}>{alarmDetail?.projectName || '--'}</TdWithCopy>
                  </span>
                </div>
                <div className={styles['basic-item']}>
                  <label>来源：</label>
                  <span className="text-over-ellipsis">
                    <TdWithCopy padding={0}>{alarmDetail?.sourceTypeName || '--'}</TdWithCopy>
                  </span>
                </div>
              </div>
              <h3 className={styles.title}>事件片段</h3>
              <div className={styles['event-info']}>
                <div className={styles.left}>
                  {!!alarmDetail?.videoImage ? (
                    <PreviewImg
                      src={alarmDetail.videoImage}
                      width={430}
                      height={286}
                      mask={false}
                      zoom={true}
                    />
                  ) : (
                    <Icon name="pic" color="#cdced4" size={60} />
                  )}
                </div>
                <div className={styles.right}>
                  <div className={styles['event-item']}>
                    <label>事件设备：</label>
                    <div className={styles['event-item-val']}>{alarmDetail?.deviceName}</div>
                  </div>
                  <div className={styles['event-item']}>
                    <label>事件描述：</label>
                    <div className={styles['event-item-val']}>
                      <TdWithCopy>{alarmDetail?.eventDesc}</TdWithCopy>
                    </div>
                  </div>
                  <div className={styles['event-item']}>
                    <label>事件时间：</label>
                    <div className={styles['event-item-val']}>{alarmDetail?.eventTime}</div>
                  </div>
                  <div className={styles['event-link']}>
                    <a onClick={() => setShowTrace(true)}>事件追溯</a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {info.tableName === 'parking_error_inout_record' && (
            <div className={styles['error-inout-detail']}>
              <h3 className={styles.plate}>{alarmDetail.plate}</h3>

              <div className={styles.content}>
                <div className={styles.info}>
                  <Row gutter={[16, 16]}>
                    <Col className="gutter-row" span={12}>
                      <div>
                        <span className={styles.label}>异常原因：</span>
                        <span className={styles.value}>{alarmDetail.alarmTypeName || '--'}</span>
                      </div>
                    </Col>
                    <div className={styles.line} />
                    <Col className="gutter-row" span={12}>
                      <div>
                        <span className={styles.label}>进场通道：</span>
                        <span className={styles.value}>{alarmDetail.inLaneName || '--'}</span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={12}>
                      <div>
                        <span className={styles.label}>进场时间：</span>
                        <span className={styles.value}>{alarmDetail.inTime || '--'}</span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={12}>
                      <div>
                        <span className={styles.label}>出场通道：</span>
                        <span className={styles.value}>{alarmDetail.outLaneName || '--'}</span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={12}>
                      <div>
                        <span className={styles.label}>出场时间：</span>
                        <span className={styles.value}>{alarmDetail.outTime || '--'}</span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={24}>
                      <div style={{ display: 'flex' }}>
                        <span
                          className={styles.label}
                          style={{ verticalAlign: 'top', flex: '0 0 auto' }}
                        >
                          进出场图片：
                        </span>
                        <span className={styles.value}>
                          <div
                            className={styles.imgItem}
                            style={{
                              display:
                                alarmDetail.inPicture || alarmDetail.inPicture2
                                  ? 'inline-block'
                                  : 'none',
                            }}
                          >
                            <Carousel autoplay={true}>
                              {alarmDetail.inPicture && (
                                <PreviewImg
                                  src={alarmDetail.inPicture}
                                  objectFit="fill"
                                  width={160}
                                  height={120}
                                />
                              )}

                              {alarmDetail.inPicture2 && (
                                <PreviewImg
                                  src={alarmDetail.inPicture2}
                                  objectFit="fill"
                                  width={160}
                                  height={120}
                                />
                              )}
                            </Carousel>
                            入场照
                          </div>
                          <div
                            className={styles.imgItem}
                            style={{
                              display:
                                !alarmDetail.inPicture && !alarmDetail.inPicture2
                                  ? 'inline-block'
                                  : 'none',
                            }}
                          >
                            <div className={styles.nodata}>
                              <img
                                src={require('@/assets/img/community/park/nodata.png')}
                                alt=""
                                className={styles.img}
                              />
                            </div>
                            未采集到入场照
                          </div>
                          <div
                            className={styles.imgItem}
                            style={{
                              display:
                                alarmDetail.outPicture || alarmDetail.outPicture2
                                  ? 'inline-block'
                                  : 'none',
                            }}
                          >
                            <Carousel autoplay={true}>
                              {alarmDetail.outPicture && (
                                <PreviewImg
                                  src={alarmDetail.outPicture}
                                  objectFit="fill"
                                  width={160}
                                  height={120}
                                />
                              )}

                              {alarmDetail.outPicture2 && (
                                <PreviewImg
                                  src={alarmDetail.outPicture2}
                                  objectFit="fill"
                                  width={160}
                                  height={120}
                                />
                              )}
                            </Carousel>
                            出场照
                          </div>
                          <div
                            className={styles.imgItem}
                            style={{
                              display:
                                !alarmDetail.outPicture && !alarmDetail.outPicture2
                                  ? 'inline-block'
                                  : 'none',
                            }}
                          >
                            <div className={styles.nodata}>
                              <img
                                src={require('@/assets/img/community/park/nodata.png')}
                                alt=""
                                className={styles.img}
                              />
                            </div>
                            未采集到出场照
                          </div>
                        </span>
                      </div>
                    </Col>
                    <div className={styles.line} />
                    <Col className="gutter-row" span={24}>
                      <div>
                        <span className={styles.label}>应收金额：</span>
                        <span className={styles.value}>{alarmDetail.tranAmount || 0}元</span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={24}>
                      <div>
                        <span className={styles.label}>优惠金额：</span>
                        <span className={styles.value}>{alarmDetail.deductedAmount || 0}元</span>
                      </div>
                    </Col>
                    <Col className="gutter-row" span={24}>
                      <div>
                        <span className={styles.label}>实收金额：</span>
                        <span className={styles.large}>{alarmDetail.cashAmount || 0}元</span>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </div>
          )}

          {['door_error_logs', 'platform_alarm', 'parking_error_open_record'].includes(
            info.tableName,
          ) && (
            <div className={styles['record-detail']}>
              <h3 className={styles.plate}>{alarmDetail[detailMap[info.tableName].title]}</h3>
              <div className={styles.content}>
                <div className={styles.info}>
                  <Row gutter={[16, 16]}>
                    {detailMap[info.tableName].content.map((item: any, index: number) => {
                      return (
                        // eslint-disable-next-line react/no-array-index-key
                        <Col key={index} className="gutter-row" span={item.colSpan || 12}>
                          <div>
                            <span className={styles.label} style={{ width: item.width || 'auto' }}>
                              {item.label}：&nbsp;
                            </span>
                            <span className={cx(styles.value, 'text-over-ellipsis')}>
                              <TdWithCopy padding={0}>
                                {(item.map
                                  ? item.map[alarmDetail[item.value]]
                                  : alarmDetail[item.value]) || '--'}
                              </TdWithCopy>
                            </span>
                          </div>
                        </Col>
                      )
                    })}
                  </Row>
                </div>
              </div>
            </div>
          )}

          <Form form={form} onFinish={onFinish} className={styles['handle-info']}>
            <div className={styles['handle-info-item']}>
              <span className={styles.label}>状态：</span>
              {isHandle ? (
                <Form.Item
                  name="handlingStatus"
                  initialValue={2}
                  rules={[{ required: true, message: '' }]}
                >
                  <Select style={{ width: 334 }} options={HandleOptions} onChange={handleChange} />
                </Form.Item>
              ) : alarmDetail?.handlingStatus === 2 ? (
                <span className={cx(styles.value, styles.finished)}>
                  <Icon name="success" size={18} color="#2EA63F" />
                  已处理
                </span>
              ) : (
                <span className={cx(styles.value, styles.agenda)}>待处理</span>
              )}
            </div>
            <div className={styles['handle-info-item']} style={{ alignItems: 'flex-start' }}>
              <span className={styles.label}>处理描述：</span>
              {isHandle ? (
                <Form.Item name="handlingDesc" noStyle>
                  <Input.TextArea style={{ height: 98, width: 580 }} disabled={isDisable} />
                </Form.Item>
              ) : (
                <span className={styles.value}>{alarmDetail?.handlingDesc}</span>
              )}
            </div>
            <div className={styles['handle-info-item']}>
              <span className={styles.label}>处理人：</span>
              <span className={styles.value}>
                {isHandle ? userInfo?.realName : alarmDetail?.handler}
              </span>
            </div>
          </Form>
          {alarmDetail?.handlingStatus !== 2 && (
            <FuncButton
              code={['handle']}
              render={{
                handle: (
                  <div className={styles.button}>
                    {isHandle ? (
                      <Button type="primary" onClick={onConfirm}>
                        确定
                      </Button>
                    ) : (
                      <Button type="primary" onClick={onHandle}>
                        处理事件
                      </Button>
                    )}
                  </div>
                ),
              }}
            />
          )}
        </div>
      </Drawer>
      {!!alarmDetail && (
        <Trace
          visible={showTrace}
          onCancel={() => setShowTrace(false)}
          devId={alarmDetail.devId}
          deviceName={alarmDetail.deviceName}
          time={alarmDetail.eventTime}
        />
      )}
    </>
  )
}
export default Detail
