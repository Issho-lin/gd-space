/*
 * @Author: linqibin
 * @Date: 2023-05-29 16:47:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-11 14:36:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Icon, Modal, Text } from '@/components'
import { Divider, Row, Slider, Switch } from 'antd'
import online from '@/assets/img/lighting/online.png'
import offline from '@/assets/img/lighting/offline.png'
import styles from './control.module.less'
import { useEffect, useMemo, useState } from 'react'
import { useApi } from '@/hooks'

interface IP {
  visible: boolean
  onCancel?: () => void
  status?: string
  deviceId?: number
  switchStatus?: number
  serialNumber?: string
  onSuccess?: () => void
}

export const ControlLight: React.FC<IP> = ({
  visible,
  onCancel,
  status,
  switchStatus,
  serialNumber,
  deviceId,
  onSuccess,
}) => {
  const {
    LightingDevice: { useDeviceControlApi },
  } = useApi('Lighting')
  const { dispatchCtrlLightSwitch, dispatchCtrlLightBrightness } = useDeviceControlApi()
  /** 开关控制 */
  const [switchVal, setSwitchVal] = useState(false)
  const onSwitch = (val: boolean) => {
    if (!deviceId) return
    dispatchCtrlLightSwitch.run({ deviceId, ledSwitch: val ? 1 : 0 }, () => {
      setSwitchVal(val)
      onSuccess?.()
    })
  }
  useEffect(() => {
    setSwitchVal(!!switchStatus)
  }, [switchStatus])

  /** 调节亮度 */
  const [brightness, setBrightness] = useState(0)
  const onBrightness = (val: number) => {
    if (!deviceId) return
    dispatchCtrlLightBrightness({ deviceId, brightness: val }, onSuccess)
  }

  return (
    <Modal title="控制灯具" width={460} open={visible} onCancel={onCancel} footer={null}>
      <Row justify="space-between" align="middle">
        <Row>
          <div className={styles.icon}>
            <Icon name="lighting" color="#428AFA" size={44} />
          </div>
          <div className={styles.box}>
            <Row style={{ marginBottom: 8 }}>
              <span className={styles.label}>SN：</span>
              <Text value={serialNumber} />
            </Row>
            <Row>
              <span style={{ marginRight: 16 }}>开关控制</span>
              <Switch
                checked={switchVal}
                onChange={onSwitch}
                className="action-switch"
                checkedChildren="开"
                unCheckedChildren="关"
                loading={dispatchCtrlLightSwitch.loading}
              />
            </Row>
          </div>
        </Row>
        {status === 'offline' ? (
          <img className={styles.status} src={offline} alt="offline" />
        ) : (
          <img className={styles.status} src={online} alt="online" />
        )}
      </Row>
      <Divider dashed />
      <div>
        <span className={styles.label}>亮度调节</span>
        <Slider onChangeComplete={onBrightness} onChange={setBrightness} value={brightness} />
      </div>
    </Modal>
  )
}

export type IELHistory = {
  hourKwh: string
  meterReadingTime: string
  areaName: string
}

export const ControlMeter: React.FC<
  IP & {
    history?: IELHistory
    onHistory?: (deviceId?: number) => void
  }
> = ({ visible, onCancel, status, serialNumber, deviceId, onHistory, history }) => {
  const {
    LightingDevice: { useElectricityMeterApi },
  } = useApi('Lighting')
  const { fetchElectricityMeterInfo, electricityMeter } = useElectricityMeterApi()

  useEffect(() => {
    if (history) return
    if (!deviceId) return
    fetchElectricityMeterInfo({ deviceId })
  }, [deviceId, fetchElectricityMeterInfo, history])

  const reading = useMemo(() => {
    return Number(history?.hourKwh ?? electricityMeter?.totalKwh ?? 0)
      .toFixed(2)
      .padStart(9, '0')
      .split('')
  }, [electricityMeter?.totalKwh, history?.hourKwh])

  return (
    <Modal title="控制电表" width={460} open={visible} onCancel={onCancel} footer={null}>
      <Row justify="space-between" align="middle">
        <Row>
          <div className={styles.icon}>
            <Icon name="GPD_DB" color="#428AFA" size={44} />
          </div>
          <div className={styles.box}>
            <Row style={{ marginBottom: 8 }}>
              {!history ? (
                <>
                  <span className={styles.label}>SN：</span>
                  <Text value={serialNumber} />
                </>
              ) : (
                <>
                  <span className={styles.label}>ID：</span>
                  <Text value={`${deviceId}`} />
                </>
              )}
            </Row>
            <div style={{ opacity: 0 }}>控制电表占位</div>
          </div>
        </Row>
        {!history && (
          <>
            {status === 'offline' ? (
              <img className={styles.status} src={offline} alt="offline" />
            ) : (
              <img className={styles.status} src={online} alt="online" />
            )}
          </>
        )}
      </Row>
      <Divider dashed />
      <div className={styles.item}>
        <span className={styles.label}>读数</span>
        <div className={styles.meter}>
          {reading.map((item, idx) => (
            // eslint-disable-next-line react/no-array-index-key
            <span key={idx} className={styles[item === '.' ? 'dot' : 'num']}>
              {item}
            </span>
          ))}
          <span className={styles.unit}>kWh</span>
        </div>
      </div>
      <div className={styles.item}>
        <span className={styles.label}>时间</span>
        <Text
          value={(history ? history.meterReadingTime : electricityMeter?.meterReadingTime) ?? '--'}
        />
      </div>
      <div className={styles.item} style={{ marginBottom: 0 }}>
        <span className={styles.label}>设备位置</span>
        <Text value={(history ? history.areaName : electricityMeter?.areaName) ?? '--'} />
      </div>
      {!history && (
        <Row justify="end" style={{ marginTop: 10 }}>
          <a onClick={() => onHistory?.(deviceId)}>查看历史记录</a>
        </Row>
      )}
    </Modal>
  )
}

export const ControlGateway: React.FC<IP> = ({
  visible,
  onCancel,
  status,
  switchStatus,
  deviceId,
  onSuccess,
}) => {
  const {
    LightingDevice: { useDeviceControlApi },
  } = useApi('Lighting')
  const {
    dispatchCtrlGatewaySwitch,
    dispatchCtrlGatewayLight,
    dispatchRestartGateway,
    dispatchSyncDeviceStatus,
  } = useDeviceControlApi()
  const [switchVal, setSwitchVal] = useState(false)
  const onSwitch = (val: boolean) => {
    if (!deviceId) return
    dispatchCtrlGatewaySwitch.run({ gatewayIds: [deviceId], ledSwitch: val ? 1 : 0 }, () => {
      setSwitchVal(val)
      onSuccess?.()
    })
  }
  useEffect(() => {
    setSwitchVal(!!switchStatus)
  }, [switchStatus])

  /** 调节亮度 */
  const [brightness, setBrightness] = useState(0)
  const onBrightness = (val: number) => {
    if (!deviceId) return
    dispatchCtrlGatewayLight({ gatewayIds: [deviceId], brightness: val }, onSuccess)
  }

  /** 重启 */
  const onRestart = () => {
    if (!deviceId) return
    dispatchRestartGateway.run({ gatewayIds: [deviceId] }, onSuccess)
  }
  /** 同步 */
  const onSync = () => {
    if (!deviceId) return
    dispatchSyncDeviceStatus.run({ deviceId }, onSuccess)
  }
  return (
    <Modal title="控制网关" width={460} open={visible} onCancel={onCancel} footer={null}>
      <Row justify="space-between" align="middle">
        <Row>
          <div className={styles.icon}>
            <Icon name="gateway" color="#428AFA" size={44} />
          </div>
          <div className={styles.box}>
            <Row style={{ marginBottom: 8 }}>
              <span className={styles.label}>SN：</span>
              <Text value="JD8788-1524KH01" />
            </Row>
            <Row>
              <span style={{ marginRight: 16 }}>开关控制</span>
              <Switch
                checked={switchVal}
                onChange={onSwitch}
                className="action-switch"
                checkedChildren="开"
                unCheckedChildren="关"
                loading={dispatchCtrlGatewaySwitch.loading}
              />
            </Row>
          </div>
        </Row>
        {status === 'offline' ? (
          <img className={styles.status} src={offline} alt="offline" />
        ) : (
          <img className={styles.status} src={online} alt="online" />
        )}
      </Row>
      <Divider dashed />
      <Row className={styles['button-group']}>
        <Button
          icon="restart"
          onClick={onRestart}
          style={{ marginLeft: 0 }}
          loading={dispatchRestartGateway.loading}
          className="sub-primary-button"
        >
          重启网关
        </Button>
        <Button
          icon="sync2"
          onClick={onSync}
          loading={dispatchSyncDeviceStatus.loading}
          className="sub-primary-button"
        >
          同步设备状态
        </Button>
      </Row>
      <div>
        <span className={styles.label}>亮度调节</span>
        <Slider onChangeComplete={onBrightness} onChange={setBrightness} value={brightness} />
      </div>
    </Modal>
  )
}
