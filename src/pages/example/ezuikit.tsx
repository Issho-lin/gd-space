/*
 * @Author: linqibin
 * @Date: 2023-01-03 14:31:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-20 17:19:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useState } from 'react'
import VideoPlayer from '../community/security/device/player'
import { Button, Input, Row, Space } from 'antd'

const PlayerExample: React.FC = () => {
  const [src, setSrc] = useState<string>('')
  const [accessToken, setAccessToken] = useState<string>()
  const [url, setUrl] = useState<string>('')

  return (
    <>
      <Row justify="center" style={{ margin: 40 }}>
        <Space>
          <Input
            placeholder="url"
            value={src}
            onChange={(e) => setSrc(e.target.value)}
            style={{ width: 320 }}
          />
          <Input
            style={{ width: 320 }}
            placeholder="accessToken"
            value={accessToken}
            onChange={(e) => setAccessToken(e.target.value)}
          />
          <Button
            type="primary"
            onClick={() => {
              // setUrl('')
              setTimeout(() => {
                setUrl(src)
              }, 500)
            }}
          >
            开始
          </Button>
        </Space>
      </Row>
      <Row justify="center">
        {!!url && !!accessToken && (
          <VideoPlayer src={url} productCode="VIDEO_IOT_YING_SHI_YUN" accessToken={accessToken} />
        )}
      </Row>
    </>
  )
}

export default PlayerExample
