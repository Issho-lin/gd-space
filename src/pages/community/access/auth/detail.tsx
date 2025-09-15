/*
 * @Author: linqibin
 * @Date: 2022-01-17 15:38:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-04 11:27:59
 * @Description: 门禁授权-详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react'
import { Form, Search, Button, Table, Drawer, FaceUpload, TdWithCopy } from '@/components'
import { Col, Row } from 'antd'
import { useApi, useColumn } from '@/hooks'
import { deviceColumns } from './const'
import dayjs from 'dayjs'
import styles from './detail.module.less'
import type { UserType, DeviceInfoType } from '@/api/community/access/auth'
import type { FormInstanceType } from '@/components/form/type'
import { TemporaryUserTypes, InvitePassType } from '@/assets/define/const'

const AuthDetail: React.ForwardRefRenderFunction<
  {
    fetchList: () => void
  },
  {
    visible?: boolean
    onClose?: () => void
    type: UserType
    form: FormInstanceType
    id?: number
    onAuth?: (userId?: string, projectId?: number) => void
    getUserId?: (userId: string) => void
    passType?: number
    projectId?: number
  }
> = ({ visible, onClose, type, form, id, onAuth, getUserId, passType, projectId }, ref) => {
  const { useAccessAuthUserApi, useAccessAuthDeviceApi } = useApi('AccessAuth')
  const { fetchUserInfo, userInfo, dispatchUploadAuthAvatar } = useAccessAuthUserApi()
  const {
    fetchDeviceInfo,
    deviceList,
    total,
    dispatchAddFaceAuthorize,
    dispatchDeleteAuthorize,
    loading,
    addFaceLoading,
  } = useAccessAuthDeviceApi()

  const videoRef = useRef<HTMLVideoElement>(null)

  const [, forceUpdate] = useReducer((x) => x + 1, 0)
  const [userId, setUserId] = useState<string>()
  const [pageIdx, setPageIdx] = useState(1)
  const [filters, setFilters] = useState<{ searchKey?: string }>({})
  const [searchKey, setSearchKey] = useState('')

  const [showUserPhoto, setShowUserPhoto] = useState('')

  const fetchList = useCallback(() => {
    if (!userId) {
      return
    }
    fetchDeviceInfo({
      userId,
      pageSize: 10,
      pageNum: pageIdx,
      ...filters,
    })
  }, [fetchDeviceInfo, pageIdx, userId, filters])

  const handleDelete = useCallback(
    (record: DeviceInfoType) => {
      dispatchDeleteAuthorize(
        {
          userId: record.userId,
          devId: record.devId,
          authType: record.authType,
          openingMode: record.openingMode,
        },
        () => {
          if (deviceList.length === 1 && pageIdx > 1) {
            setPageIdx((idx) => idx - 1)
          } else {
            setFilters((fs) => ({ ...fs }))
          }
        },
      )
    },
    [deviceList.length, dispatchDeleteAuthorize, pageIdx],
  )

  const handleFaceAuth = useCallback(
    (record: DeviceInfoType) => {
      dispatchAddFaceAuthorize(
        {
          userId: record.userId,
          devId: record.devId,
          authType: record.authType,
          openingMode: record.openingMode,
        },
        fetchList,
      )
    },
    [dispatchAddFaceAuthorize, fetchList],
  )

  const handleTableAction = useCallback(
    (action: string, record: DeviceInfoType) => {
      switch (action) {
        case 'face':
          handleFaceAuth(record)
          break
        case 'delete':
          handleDelete(record)
          break

        default:
          break
      }
    },
    [handleDelete, handleFaceAuth],
  )

  const onUploadSuccess = useCallback(
    (url) => {
      if (!userId) {
        return
      }
      dispatchUploadAuthAvatar({
        userId,
        userPhoto: url,
      })
    },
    [dispatchUploadAuthAvatar, userId],
  )

  const [columns] = useColumn({
    _columns: deviceColumns,
    actions: ['face', 'delete'],
    width: 140,
    onClick: handleTableAction,
    renderCustom: {
      face: (record: DeviceInfoType) => <a>{record.openingMode === 5 ? '刷卡授权' : '人脸授权'}</a>,
    },
    disabled: (item, record: any) => {
      // 开门方式为人脸 不能删除
      return record.openingMode === 1 && item === 'delete'
    },
  })

  const handleSearch = useCallback((v) => {
    setFilters({
      searchKey: v,
    })
    setPageIdx(1)
  }, [])

  const title = useMemo(() => {
    switch (type) {
      case 'client':
        return '住户'
      case 'staff':
        return '员工'
      case 'temporary':
        return '访客'
      case 'enterpriseStaff':
        return '企业员工'
      default:
        break
    }
  }, [type])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    if (id) {
      fetchUserInfo({ id }, type)
    }
  }, [fetchUserInfo, id, type])

  useEffect(() => {
    if (userInfo) {
      form.setFieldsValue(userInfo)
      setShowUserPhoto(userInfo.showUserPhoto)
      forceUpdate()
      setUserId(userInfo.userId)
      getUserId?.(userInfo.userId)
    }
  }, [form, getUserId, userInfo])

  useEffect(() => {
    if (!visible) {
      setShowUserPhoto('')
      setUserId(undefined)
      setSearchKey('')
      setFilters({})
      setPageIdx(1)
    }
  }, [visible])

  useImperativeHandle(
    ref,
    () => ({
      fetchList,
    }),
    [fetchList],
  )

  return (
    <>
      <Drawer open={visible} title={`${title}授权详情`} width={1093} onClose={onClose} forceRender>
        <div className={styles['user-info']}>
          <h3 className={styles.title}>人员信息</h3>
          <div className={styles.content}>
            <div className={styles.form}>
              <Form width="60%" form={form} labelAlign="left">
                <Row gutter={10}>
                  <Col span={12}>
                    <Form.Item name="userName" noStyle>
                      <span>
                        <label>人员姓名：</label>
                        {form?.getFieldValue('userName')}
                      </span>
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item noStyle name="genderName">
                      <span>
                        <label>性别：</label>
                        {form?.getFieldValue('genderName')}
                      </span>
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item noStyle name="userMobile">
                      <span>
                        <label>手机号码：</label>
                        {form?.getFieldValue('userMobile')}
                      </span>
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item noStyle labelCol={{ span: 5 }} wrapperCol={{ span: 19 }}>
                      <Form.Item noStyle name="clientCertificateTypeName">
                        <span>
                          <label>证件号码：</label>
                          {form?.getFieldValue('clientCertificateTypeName')}
                        </span>
                      </Form.Item>
                      {form?.getFieldValue('clientCertificateTypeName') &&
                      form.getFieldValue('userCertificateCode')
                        ? ' / '
                        : ''}
                      {!form?.getFieldValue('clientCertificateTypeName') &&
                      !form.getFieldValue('userCertificateCode')
                        ? '--'
                        : ''}
                      <Form.Item noStyle name="userCertificateCode">
                        <span>{form.getFieldValue('userCertificateCode')}</span>
                      </Form.Item>
                    </Form.Item>
                  </Col>
                  {type === 'client' && (
                    <Col span={12}>
                      <Form.Item noStyle>
                        <Form.Item noStyle name="userBuildingName">
                          <span>
                            <label>房屋：</label>
                            {form?.getFieldValue('userBuildingName')}
                          </span>
                        </Form.Item>
                        <Form.Item noStyle name="userHouseName">
                          <span>{form?.getFieldValue('userHouseName')}</span>
                        </Form.Item>
                        <Form.Item noStyle name="userTypeName">
                          <span>（{form?.getFieldValue('userTypeName')}）</span>
                        </Form.Item>
                      </Form.Item>
                    </Col>
                  )}
                  <Col span={12}>
                    <Form.Item noStyle name="userOrgName">
                      <span>
                        <label>
                          {type === 'staff'
                            ? '所属组织：'
                            : type === 'enterpriseStaff'
                            ? '所属企业：'
                            : '所属项目：'}
                        </label>
                        {form?.getFieldValue('userOrgName')}
                      </span>
                    </Form.Item>
                  </Col>
                  {type === 'staff' && (
                    <>
                      <Col span={12}>
                        <Form.Item noStyle name="userJob">
                          <span>
                            <label>职务：</label>
                            {form?.getFieldValue('userJob')}
                          </span>
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item noStyle name="nativePlace">
                          <span>
                            <label>籍贯：</label>
                            {form?.getFieldValue('nativePlace')}
                          </span>
                        </Form.Item>
                      </Col>
                    </>
                  )}
                  {type === 'temporary' && (
                    <>
                      <Col span={12}>
                        <Form.Item name="userType" noStyle>
                          <span>
                            <label>人员类型：</label>
                            {
                              TemporaryUserTypes.find(
                                (p) => p.value === form?.getFieldValue('userType'),
                              )?.label
                            }
                          </span>
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item name="beVisitedUserName" noStyle>
                          <span>
                            <label>被访人姓名：</label>
                            {form?.getFieldValue('beVisitedUserName')}
                          </span>
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item noStyle name="createTime" labelCol={{ span: 4 }}>
                          <span>
                            <label>添加时间：</label>
                            {dayjs(new Date(form?.getFieldValue('createTime'))).format(
                              'YYYY-MM-DD HH:mm:ss',
                            )}
                          </span>
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          label="有效通行时间"
                          style={{ marginBottom: 0 }}
                          labelCol={{ span: 4 }}
                        >
                          <Form.Item noStyle name="startTime">
                            <span>
                              {dayjs(new Date(form?.getFieldValue('startTime'))).format(
                                'YYYY-MM-DD HH:mm:ss',
                              )}
                              &nbsp;~ &nbsp;
                            </span>
                          </Form.Item>
                          <Form.Item noStyle name="endTime">
                            <span>
                              {dayjs(new Date(form?.getFieldValue('endTime'))).format(
                                'YYYY-MM-DD HH:mm:ss',
                              )}
                            </span>
                          </Form.Item>
                        </Form.Item>
                      </Col>
                    </>
                  )}
                  {type === 'client' && (
                    <>
                      <Col span={12}>
                        <Form.Item noStyle name="registerTypeName">
                          <span>
                            <label>来源：</label>
                            {form?.getFieldValue('registerTypeName')}
                          </span>
                        </Form.Item>
                      </Col>
                    </>
                  )}
                  <Col span={12}>
                    <Form.Item noStyle name="virtualPhone">
                      <span>
                        <label>第三方虚拟号：</label>
                        {form?.getFieldValue('virtualPhone')}
                      </span>
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item noStyle name="icCardNo">
                      <span className={styles['ic-card']}>
                        <label>门禁卡号：</label>
                        <span className={styles['ic-card-value']}>
                          <TdWithCopy>{form?.getFieldValue('icCardNo')}</TdWithCopy>
                        </span>
                      </span>
                    </Form.Item>
                  </Col>
                  {type === 'temporary' && (
                    <Col span={12}>
                      <Form.Item noStyle name="passType">
                        <span>
                          <label>邀请状态：</label>
                          {InvitePassType.find((item) => item.value === passType)?.label}
                        </span>
                      </Form.Item>
                    </Col>
                  )}
                </Row>
              </Form>
              <div className={styles.photo}>
                <span className={styles.label}>人脸录入：</span>
                <FaceUpload onSuccess={onUploadSuccess} defaultImg={showUserPhoto} />
              </div>
            </div>
          </div>
        </div>
        <div className={styles['device-info']}>
          <h3 className={styles.title}>门禁授权</h3>
          <div className={styles['filter-form']}>
            <Search
              style={{ width: 248 }}
              placeholder="输入门禁名称或设备ID查询"
              onSearch={handleSearch}
              value={searchKey}
              onChange={(e) => setSearchKey(e.target.value)}
            />
            <Button
              type="primary"
              onClick={() => {
                console.log(projectId)
                onAuth?.(
                  userInfo?.userId,
                  type === 'enterpriseStaff' ? projectId : userInfo?.userOrgId,
                )
              }}
              icon="add"
            >
              添加授权
            </Button>
          </div>
          <Table
            columns={columns}
            dataSource={deviceList}
            current={pageIdx}
            // @ts-ignore
            onChange={setPageIdx}
            total={total}
            rowKey={(record) => record.devId + record.openingMode}
            loading={loading || addFaceLoading}
          />
        </div>
      </Drawer>
      <video ref={videoRef} style={{ display: 'none' }} width="430" height="430" autoPlay muted />
    </>
  )
}
export default forwardRef(AuthDetail)
