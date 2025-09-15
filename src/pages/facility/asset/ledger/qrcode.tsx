/*
 * @Author: linqibin
 * @Date: 2023-06-12 16:16:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 17:23:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal } from '@/components'
import { canvasToImage } from '@/utils/file'
import html2canvas from 'html2canvas'
import { Row } from 'antd'
import QrCode from 'qrcode.react'
import { useCallback } from 'react'
import styles from './qrcode.module.less'

interface IP {
  visible: boolean
  onCancel?: () => void
  deviceName?: string
  qrCodeInfo: {
    c: string
    i: string
    t: string
  }
}

const QrCodeDownload: React.FC<IP> = ({ visible, onCancel, qrCodeInfo, deviceName }) => {
  const handleDownQrcode = useCallback(async () => {
    // const qrcode = document.querySelector('#qrcode') as HTMLCanvasElement
    // if (qrcode) {
    //   canvasToImage(qrcode, '设备台账二维码')
    // }
    const node = document.querySelector('#qrCode') as HTMLElement
    const canvas = await html2canvas(node, {
      allowTaint: true,
      scale: 1,
      useCORS: true,
    })
    if (canvas) {
      canvasToImage(canvas, `设备台账二维码--${deviceName}`)
    }
  }, [deviceName])
  return (
    <Modal
      open={visible}
      title="二维码下载"
      // width={348}
      footer={
        <Row justify="center">
          <Button onClick={onCancel}>取消</Button>
          <Button type="primary" onClick={handleDownQrcode}>
            下载
          </Button>
        </Row>
      }
      onCancel={onCancel}
    >
      <div className={styles['qrcode-box']}>
        <div id="qrCode">
          <QrCode id="qrcode" size={300} value={JSON.stringify(qrCodeInfo)} level="Q" />
          <div className={styles['device-info']}>
            <span>{deviceName}</span>
            <span>{qrCodeInfo.c}</span>
          </div>
        </div>
      </div>
    </Modal>
  )
}
export default QrCodeDownload
