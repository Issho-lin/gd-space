/*
 * @Author: linqibin
 * @Date: 2024-07-15 15:26:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-17 15:37:51
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/withFixedLeft'
import DeviceList from './deviceList'
import { Button, NewTitle, SubTitle } from '@components'
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Row } from 'antd'
import { useStyleStore } from '@store/style'

const ConfigurationPreview: React.FC = () => {
  const [name, setName] = useState<string>()
  const [previewPath, setPreviewPath] = useState<string>()

  const theme = useStyleStore((state) => state.theme)
  //   const [visible, setVisible] = useState(false)

  const iframeRef = useRef<HTMLIFrameElement>(null)

  const navigate = useNavigate()

  const onChange = (item) => {
    console.log(item)
    setName(item?.name)
    setPreviewPath(item?.previewPath + '&CORS=true')
  }

  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    window.addEventListener('message', (e) => {
      if (e.data === 'contentWindow:loaded') {
        setLoaded(true)
      }
    })
  }, [])

  useEffect(() => {
    if (!loaded || !iframeRef.current) {
      return
    }
    iframeRef.current.contentWindow?.postMessage({ theme }, '*')
  }, [loaded, theme])

  return (
    <Main tree={<DeviceList onChange={onChange} />} contentStyle={{ paddingBottom: 20 }}>
      <NewTitle renderOperate={<SubTitle>{name}</SubTitle>}>
        <Button onClick={() => navigate('/community/configuration/list')}>返回</Button>
      </NewTitle>
      <Row style={{ justifyContent: 'center', height: 'calc(100% - 100px)', position: 'relative' }}>
        <iframe
          ref={iframeRef}
          src={previewPath}
          style={{ width: '100%' }}
          frameBorder={0}
          scrolling="false"
          allowFullScreen={true}
        />
        {/* <img
          src={thumb}
          style={{ height: '100%', opacity: visible ? 0 : 1, transition: 'all 300ms' }}
        /> */}
        {/* <div
          style={{ position: 'absolute', right: 20, bottom: 20, cursor: 'pointer' }}
          onClick={() => setVisible(true)}
        >
          <Icon name="zoom" size={20} color="#E6E6E6" />
        </div> */}
      </Row>
      {/* <Image
        style={{ display: 'none' }}
        src={thumb}
        preview={{
          visible,
          src: thumb,
          onVisibleChange: () => {
            setVisible(false)
          },
        }}
      /> */}
    </Main>
  )
}
export default ConfigurationPreview
