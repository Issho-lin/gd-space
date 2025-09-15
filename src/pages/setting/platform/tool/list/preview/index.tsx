/*
 * @Author: liuyue
 * @Date:  2024-12-06 16:48:34
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-18 16:35:38
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useEffect, useRef, useState } from 'react'
import { Button, Modal, Row } from 'antd'
import { useStyleStore } from '@store/style'
import { Loading } from '@components'

const ConfigurationPreview: React.FC<{
  onCancel: () => void
  showModal: boolean
  previewPath?: string
  name?: string
}> = ({ onCancel, showModal, previewPath, name }) => {
  const theme = useStyleStore((state) => state.theme)

  const iframeRef = useRef<HTMLIFrameElement>(null)

  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    window.addEventListener('message', (e) => {
      if (e.data === 'contentWindow:loaded') {
        setLoaded(true)
      }
    })
  }, [])

  useEffect(() => {
    console.log(loaded)
    if (!loaded || !iframeRef.current) {
      return
    }
    iframeRef.current.contentWindow?.postMessage({ theme }, '*')
  }, [loaded, theme])

  return (
    <Modal
      open={showModal}
      onCancel={onCancel}
      title={name}
      width={'100%'}
      centered
      footer={<Button onClick={onCancel}>关闭</Button>}
    >
      <Row
        style={{ justifyContent: 'center', height: 'calc(100vh - 300px)', position: 'relative' }}
      >
        <iframe
          ref={iframeRef}
          src={previewPath}
          style={{ width: '100%' }}
          frameBorder={0}
          scrolling="false"
          allowFullScreen={true}
        />
        <Loading show={!loaded} />
      </Row>
    </Modal>
  )
}
export default ConfigurationPreview
