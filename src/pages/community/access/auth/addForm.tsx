/*
 * @Author: linqibin
 * @Date: 2022-01-19 14:10:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-04 11:24:51
 * @Description: 新增表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useCallback, useState } from 'react'
import { Modal, Button, Loading } from '@/components'
import { Row, Col, Checkbox, Select, message, Input } from 'antd'
import { useApi } from '@/hooks'
import { request } from '@/utils/xhr'
import styles from './addForm.module.less'

const AddForm: React.FC<{
  userId?: string
  onCancel?: () => void
  visible: boolean
  onSuccess?: (data?: { supportCard: boolean; icCardNo: string }) => void
  onChangeProject?: (v: number) => void
  projectId?: number
  actionType?: string
}> = ({ userId, onCancel, visible, onSuccess, onChangeProject, projectId, actionType }) => {
  const { useAccessBuildDeviceNewApi } = useApi('AccessDevice')
  const { useAccessAuthDeviceApi } = useApi('AccessAuth')
  const { useFetchProjectOptionsApi } = useApi('Common')

  const {
    fetchBuildDevice,
    buildDevice,
    setBuildDevice,
    supportCard,
    setSupportCard,
    icCardNo,
    setIcCardNo,
    authType,
    loading,
  } = useAccessBuildDeviceNewApi()
  const { dispatchAddAuthorize, confirmLoading } = useAccessAuthDeviceApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)
  const [builds, setBuilds] = useState<any[]>([])
  const handleAddAuth = useCallback(() => {
    try {
      if (!projectId) {
        message.warning('请选择项目')
        return
      }
      const buildIds: number[] = []
      const userHouseCode: string[] = []

      builds.forEach((item) => {
        const _item = JSON.parse(item)
        const { buildId, thirdPartyHouseCode } = _item
        if (buildId) {
          buildIds.push(buildId)
        }
        if (thirdPartyHouseCode) {
          userHouseCode.push(thirdPartyHouseCode)
        }
      })

      dispatchAddAuthorize(
        {
          userId,
          projectId,
          buildIds,
          userHouseCode,
          icCardNo,
          authType,
        },
        () => {
          onSuccess?.({
            supportCard,
            icCardNo,
          })
        },
      )
    } catch (err) {}
  }, [projectId, builds, dispatchAddAuthorize, userId, icCardNo, authType, onSuccess, supportCard])

  // const handleRemoveBuild = useCallback((buildId: number) => {
  //   setBuilds((bs) => {
  //     const ids = bs.filter((b) => {
  //       const cur = JSON.parse(b)
  //       if (cur.thirdPartyHouseCode) {
  //         return cur.thirdPartyHouseCode !== buildId
  //       }
  //       return cur.buildId !== buildId
  //     })
  //     return ids
  //   })
  // }, [])

  const onCheckAllChange = useCallback(
    ({ target }) => {
      const { checked } = target
      setIndeterminate(false)
      setCheckAll(checked)
      if (checked) {
        setBuilds(
          buildDevice.map((item) => {
            return JSON.stringify({
              buildId: item.buildId,
              buildName: item.buildName,
              houseName: item.houseName,
              thirdPartyHouseCode: item.thirdPartyHouseCode,
            })
          }),
        )
      } else {
        setBuilds([])
      }
    },
    [buildDevice],
  )

  useEffect(() => {
    setBuilds([])
    console.log(projectId, userId, visible)
    if (projectId && userId && visible) {
      fetchBuildDevice({
        userId,
        projectId,
      })
    }
  }, [fetchBuildDevice, projectId, userId, visible])

  useEffect(() => {
    if (!visible) {
      setBuilds([])
      setIcCardNo('')
      setSupportCard(false)
      setBuildDevice([])
      setCheckAll(false)
      setIndeterminate(false)
    }
  }, [setBuildDevice, setIcCardNo, setSupportCard, visible])

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  useEffect(() => {
    const checkedBuilds = buildDevice?.filter((item) => item.checked)
    if (!checkedBuilds?.length) {
      return
    }
    setBuilds(
      checkedBuilds.map((item) =>
        JSON.stringify({
          buildId: item.buildId,
          buildName: item.buildName,
          houseName: item.houseName,
          thirdPartyHouseCode: item.thirdPartyHouseCode,
        }),
      ),
    )
  }, [buildDevice])

  useEffect(() => {
    if (visible) {
      setIndeterminate(!!builds.length && builds.length < buildDevice.length)
      setCheckAll(builds.length === buildDevice.length)
    }
  }, [buildDevice.length, builds, visible])

  useEffect(() => {
    if (visible && actionType === 'staff' && projectOptions.length === 1) {
      onChangeProject?.(projectOptions[0].value)
    }
  }, [actionType, onChangeProject, projectOptions, projectOptions.length, visible])

  const readCard = useCallback(() => {
    try {
      request({
        url: `http://127.0.0.1:50176/readcard.do?r=${new Date().getTime()}`,
        method: 'get',
        token: {},
      }).then((res: any) => {
        message.success(res.Msg)
        if (res.Result) {
          const cardNo = res.Result.slice(2)
          setIcCardNo((prev) => {
            if (!prev) {
              return cardNo
            }
            if (prev.includes(cardNo)) {
              return prev
            }
            return prev + ',' + cardNo
          })
        }
      })
    } catch (err) {}
  }, [setIcCardNo])

  return (
    <Modal
      open={visible}
      title="添加授权"
      onCancel={onCancel}
      onOk={handleAddAuth}
      width={600}
      zIndex={1001}
      confirmLoading={confirmLoading}
    >
      <div className={styles['add-modal']}>
        {actionType === 'staff' && (
          <div className={styles['project-selector']}>
            <span className={styles.label}>选择项目：</span>
            <Select
              placeholder="请选择项目"
              style={{ width: '80%' }}
              value={projectId}
              onChange={onChangeProject}
            >
              {projectOptions.map((item) => (
                <Select.Option value={item.value} key={item.value}>
                  {item.label}
                </Select.Option>
              ))}
            </Select>
          </div>
        )}
        <p className={styles.desc}>选择以下空间，将空间内的门禁设备授权给当前用户</p>
        {!!supportCard && (
          <p className={styles['card-no']}>
            <label>门禁卡号：</label>
            <Input
              value={icCardNo}
              style={{ flex: 1 }}
              onChange={(e) => setIcCardNo(e.target.value)}
            />
            <Button type="primary" onClick={readCard}>
              读卡
            </Button>
          </p>
        )}
        <div className={styles['selected-tags']}>
          <span className={styles.label}>授权空间：</span>
          {/* <ul className={styles['tag-list']}>
            {builds?.map((build) => {
              const item = JSON.parse(build)
              const key = item.thirdPartyHouseCode
                ? `house-${item.thirdPartyHouseCode}`
                : `build-${item.buildId}`
              return (
                <li key={key} className={styles.tag}>
                  <span>{item.houseName || item.buildName}</span>
                  <Icon
                    onClick={() => handleRemoveBuild(item.thirdPartyHouseCode || item.buildId)}
                    type="close"
                    size={12}
                  />
                </li>
              )
            })}
          </ul> */}
        </div>
        <div className={styles.divider} />
        {!!buildDevice?.length ? (
          <div className={styles['checkbox-group']}>
            <Checkbox
              indeterminate={indeterminate}
              checked={checkAll}
              onChange={onCheckAllChange}
              style={{ marginBottom: 20, fontWeight: 600 }}
            >
              全选
            </Checkbox>
            <Checkbox.Group onChange={setBuilds} value={builds} style={{ width: '100%' }}>
              <Row gutter={10}>
                {buildDevice.map((item) => {
                  const key = item.thirdPartyHouseCode
                    ? `house-${item.thirdPartyHouseCode}`
                    : `build-${item.buildId}`
                  return (
                    <Col key={key} span={8} title={item.houseName || item.buildName}>
                      <Checkbox
                        value={JSON.stringify({
                          buildId: item.buildId,
                          buildName: item.buildName,
                          houseName: item.houseName,
                          thirdPartyHouseCode: item.thirdPartyHouseCode,
                        })}
                      >
                        {item.houseName || item.buildName}
                      </Checkbox>
                    </Col>
                  )
                })}
              </Row>
            </Checkbox.Group>
          </div>
        ) : (
          !!projectId && (
            <div className={styles.empty}>
              所属{actionType === 'enterpriseStaff' ? '企业' : '项目'}下的楼栋没有绑定门禁设备
            </div>
          )
        )}
      </div>
      <Loading show={loading} />
    </Modal>
  )
}
export default AddForm
