/*
 * @Author: linqibin
 * @Date: 2024-06-12 14:38:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-24 16:08:29
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Icon, Modal, Text } from '@components'
import { useApi } from '@hooks'
import { Col, Row, Form, Badge } from 'antd'
import { useEffect, useState } from 'react'
import { DeviceStatus } from '@/assets/define/const'
import Video from '@/pages/community/security/device/video'
import { useTranslation } from 'react-i18next'
interface IProps {
  visible?: boolean
  onCancel?: VoidFunction
  id?: number
  eMapId?: number
}
const AlarmModal: React.FC<IProps> = ({ visible, onCancel, id, eMapId }) => {
  const { t } = useTranslation('platform')
  const { usePointDataApi, useDeviceRelationApi } = useApi('ElectronicMap')
  const { getPointDetail, pointData } = usePointDataApi()
  const { getDeviceRelationByDeviceId, relationDeviceList } = useDeviceRelationApi()
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive } = useAliyunLiveApi()
  const [form] = Form.useForm()
  const [showVideo, setShowVideo] = useState(false)
  const [videoSource, setVideoSource] = useState('')
  useEffect(() => {
    if (!pointData?.deviceId) {
      return
    }
    getDeviceRelationByDeviceId({
      pageNum: 1,
      pageSize: -1,
      deviceId: pointData.deviceId as any,
    })
  }, [getDeviceRelationByDeviceId, pointData?.deviceId])
  const onPlay = async (devId: number) => {
    if (!devId) return
    const res = await fetchAliyunVideoLive({
      devId,
    })
    if (!res) {
      return
    }
    setShowVideo(true)
    setVideoSource(res.wsVideoUrl || res.videoUrl)
  }
  useEffect(() => {
    if (!showVideo) {
      setVideoSource('')
    }
  }, [showVideo])
  useEffect(() => {
    if (visible && id && eMapId) {
      getPointDetail({
        deviceId: id,
        eMapId,
      }).then((res) => {
        if (res) {
          const area: string[] = [res.areaName, res.buildingName, res.floorName].filter(
            (item) => item,
          )
          const status =
            res.deviceStatus === 0 ? 'warning' : res.deviceStatus === 1 ? 'success' : 'default'
          form.setFieldsValue({
            ...res,
            categoryAndSubCategoryName: res.categoryName + '/' + res.subCategoryName,
            area: area.join('/'),
            deviceStatusName: (
              <Badge
                status={status}
                text={DeviceStatus.find((item) => item.value === res.deviceStatus)?.label}
              />
            ),
          })
        } else {
          form.resetFields()
        }
      })
    }
  }, [eMapId, form, getPointDetail, id, visible])
  return (
    <Modal title={t('$详细信息$')} width={680} open={visible} onCancel={onCancel} footer={null}>
      <Row
        style={{
          paddingLeft: 40,
          paddingRight: 40,
        }}
      >
        <Col span={8}>
          <Row justify="center" align="top">
            {!!pointData && (
              <Icon
                name={pointData.subCategoryId}
                size={100}
                color="#000000"
                style={{
                  lineHeight: '130px',
                }}
              />
            )}
          </Row>
          <Row
            justify="center"
            style={{
              marginBottom: 30,
              marginTop: 10,
            }}
          >
            {pointData?.deviceName}
          </Row>
          {!!relationDeviceList?.length && (
            <ButtonSeries showCount={1}>
              {relationDeviceList?.map((item, index) => (
                <Button
                  key={item.relationDeviceId}
                  type="primary"
                  onClick={() => onPlay(item.devId)}
                >
                  {t('$实时视频$')}
                  {relationDeviceList.length > 1 ? index + 1 : ''}
                </Button>
              ))}
            </ButtonSeries>
          )}
        </Col>
        <Col span={2} />
        <Col span={14}>
          <Form
            form={form}
            // layout={{ labelCol: { span: 6 }, wrapperCol: { span: 15 } }}
            labelAlign="left"
          >
            <Form.Item label={t('$设备状态$')} name="deviceStatusName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$产品大小类$')} name="categoryAndSubCategoryName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$设备类型$')} name="typeName">
              <Text />
            </Form.Item>
            <Form.Item label={t('$所属区域/楼栋/楼层$')} name="area">
              <Text />
            </Form.Item>
            <Form.Item label={t('$设备位置$')} name="position">
              <Text />
            </Form.Item>
            <Form.Item label={t('$数据更新时间$')} name="updateTime">
              <Text />
            </Form.Item>
          </Form>
        </Col>
      </Row>
      <Video
        visible={showVideo}
        deviceName={pointData?.deviceName}
        onCancel={() => setShowVideo(false)}
        src={videoSource}
        devId={id}
      />
    </Modal>
  )
}
export default AlarmModal
