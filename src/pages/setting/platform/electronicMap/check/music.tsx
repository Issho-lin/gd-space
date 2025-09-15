/*
 * @Author: linqibin
 * @Date: 2025-02-14 11:17:06
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-25 11:52:34
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Text } from '@components'
import { useApi } from '@hooks'
import { Form, Slider, Switch } from 'antd'
import { useCallback, useEffect, useMemo } from 'react'

interface IProps {
  id?: number
  eMapId?: number
  visible: boolean
  onCancel: VoidFunction
  projectId?: number
}

const MusicModal: React.FC<IProps> = ({ visible, onCancel, id, eMapId }) => {
  const { usePointDataApi } = useApi('ElectronicMap')
  const { getPointDetail, pointData } = usePointDataApi()
  const {
    Music: { useMusicDeviceApi },
    Release: { useMediaPropertyApi },
  } = useApi('Integration')
  const {
    getMusicDevicePages,
    musicDevicePages,
    controlMusicDevice,
    ctrlLoading,
    setMusicDeviceVol,
  } = useMusicDeviceApi()
  const { mediaDeviceDetail, getMediaDeviceDetail, batchCtrlPlay, batchCtrlVolume } =
    useMediaPropertyApi()

  const [form] = Form.useForm()
  const getData = useCallback(() => {
    if (visible && id && eMapId) {
      getPointDetail({
        deviceId: id,
        eMapId,
      }).then((res) => {
        if (res) {
          form.setFieldsValue({
            position: res.position,
          })
        }
        if (res?.subCategoryId === 'sub_background_music') {
          getMusicDevicePages({ searchKey: `${res?.deviceCode}`, pageNum: 1, pageSize: 1 })
        } else if (res?.subCategoryId === 'information_delivery') {
          getMediaDeviceDetail({ deviceId: id })
        }
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eMapId, form, id, visible])

  const cur = useMemo<any>(() => {
    if (pointData?.subCategoryId === 'sub_background_music') {
      return musicDevicePages?.[0]
    }
    return mediaDeviceDetail
  }, [mediaDeviceDetail, musicDevicePages, pointData?.subCategoryId])

  useEffect(() => {
    if (cur && pointData?.subCategoryId === 'sub_background_music') {
      const runStatusDes = `${cur.runStatus}` === '1' ? '运行' : '关闭'
      form.setFieldsValue({
        deviceStatusDes: cur.deviceStatusDes,
        runStatusDes,
        deviceCode: cur.deviceCode,
        runStatus: !!cur.runStatus,
        curVol: +cur.curVol,
        musicInfo: cur.musicInfo,
        serverMusicId: cur.serverMusicId,
      })
    } else if (cur) {
      // const deviceStatusMap = ['未激活', '在线', '离线', '故障']
      // const deviceStatusDes =
      //   !cur.deviceStatus && cur.deviceStatus !== 0 ? '--' : deviceStatusMap[cur.deviceStatus]
      form.setFieldsValue({
        deviceStatusDes: cur.deviceStatusDes,
        runStatusDes: cur.runStatusDes,
        deviceCode: cur.deviceCode,
        runStatus: !!cur.runStatus,
        curVol: +cur.curVol,
        mediaName: cur.mediaName,
        typeName: cur.typeName,
      })
    }
  }, [cur, form, pointData?.subCategoryId])

  useEffect(() => {
    getData()
  }, [getData])

  const onSwitchChange = useCallback(
    (v, record: (typeof musicDevicePages)[0]) => {
      if (pointData?.subCategoryId === 'sub_background_music') {
        controlMusicDevice(
          {
            deviceId: record.deviceId,
            controlVal: +v,
            serverMusicId: record.serverMusicId,
          },
          () => {
            getMusicDevicePages({ searchKey: `${record.deviceCode}`, pageNum: 1, pageSize: 1 })
          },
        )
      } else {
        batchCtrlPlay.runAsync(
          {
            runStatus: 1,
            deviceIds: [record.deviceId],
          },
          () => {
            getMediaDeviceDetail({ deviceId: +record.deviceId })
          },
        )
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pointData],
  )

  const onVolumeSubmit = useCallback(
    (v, record: (typeof musicDevicePages)[0]) => {
      if (pointData?.subCategoryId === 'sub_background_music') {
        setMusicDeviceVol(
          {
            deviceId: record.deviceId,
            volumeVal: v,
          },
          () => {
            getMusicDevicePages({ searchKey: `${record.deviceCode}`, pageNum: 1, pageSize: 1 })
          },
        )
      } else {
        batchCtrlVolume.run(
          {
            curVol: v,
            deviceIds: [record.deviceId],
          },
          () => {
            getMediaDeviceDetail({ deviceId: +record.deviceId })
          },
        )
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pointData],
  )

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title={pointData?.deviceName}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={500}
    >
      <Form
        form={form}
        labelCol={{
          span: 6,
        }}
        wrapperCol={{
          span: 16,
        }}
      >
        <Form.Item label="设备状态" name="deviceStatusDes">
          <Text />
        </Form.Item>
        <Form.Item label="运行状态" name="runStatusDes">
          <Text />
        </Form.Item>
        <Form.Item label="设备编码" name="deviceCode">
          <Text />
        </Form.Item>
        <Form.Item label="设备位置" name="position">
          <Text />
        </Form.Item>
        <Form.Item label="启停控制">
          <Switch
            checked={!!cur?.runStatus}
            loading={ctrlLoading || batchCtrlPlay.loading}
            onChange={(v) => {
              onSwitchChange(v, cur)
            }}
          />
        </Form.Item>
        <Form.Item label="音量调节" name="curVol">
          <Slider
            value={+cur?.curVol}
            min={0}
            max={pointData?.subCategoryId === 'information_delivery' ? 15 : 100}
            onChangeComplete={(v) => {
              onVolumeSubmit(v, cur)
            }}
          />
        </Form.Item>
        {pointData?.subCategoryId === 'sub_background_music' ? (
          <>
            <Form.Item label="音乐名称" name="musicInfo">
              <Text />
            </Form.Item>
            <Form.Item label="音乐ID" name="serverMusicId">
              <Text />
            </Form.Item>
          </>
        ) : (
          <>
            <Form.Item label="媒体名称" name="mediaName">
              <Text />
            </Form.Item>
            <Form.Item label="媒体分类" name="typeName">
              <Text />
            </Form.Item>
          </>
        )}
      </Form>
    </Modal>
  )
}
export default MusicModal
