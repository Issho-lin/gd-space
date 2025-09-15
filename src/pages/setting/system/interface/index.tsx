/*
 * @Author: linqibin
 * @Date: 2021-12-21 15:36:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 11:14:42
 * @Description: 接口监控
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import InterfaceList from './list'
import Exception from './exception'
import Main from '@/layouts/main'

const Interface: React.FC = () => {
  const [showModal, setShowModal] = useState(false)
  const [serviceName, setServiceName] = useState<string>('')
  const handleException = useCallback((record) => {
    setServiceName(record.serviceName)
    setShowModal(true)
  }, [])
  useEffect(() => {
    if (!showModal) {
      setServiceName('')
    }
  }, [showModal])
  return (
    <Main>
      {/* <Title /> */}
      <InterfaceList handleException={handleException} />
      <Exception
        visible={showModal}
        onCancel={() => {
          setShowModal(false)
        }}
        serviceName={serviceName}
      />
    </Main>
  )
}
export default Interface
