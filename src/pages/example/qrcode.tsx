import { Button } from '@components'
import { Input, Row } from 'antd'
import QrCode from 'qrcode.react'
import { useState } from 'react'

const QrCodeGenerator: React.FC = () => {
  const [qrCodeInfo, setQrcodeInfo] = useState<string>('')
  const [value, setValue] = useState<string>('')
  return (
    <div style={{ width: 500, margin: '100px auto' }}>
      <Input.TextArea rows={6} value={value} onChange={(e) => setValue(e.target.value)} />
      <Row justify="end" style={{ margin: '30px 0' }}>
        <Button type="primary" onClick={() => setQrcodeInfo(value)}>
          生成二维码
        </Button>
      </Row>
      <Row justify="center">
        {!!qrCodeInfo && <QrCode id="qrcode" size={300} value={qrCodeInfo} level="Q" />}
      </Row>
    </div>
  )
}
export default QrCodeGenerator
