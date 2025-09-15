/*
 * @Author: liuyue
 * @Date: 2022-04-06 09:11:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 18:03:46
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useState } from 'react'
import LeftList from './leftList'
import TopList from './TopList'
import RightList from './rightList'
import Main from '@/layouts/main'

const DeviceType: React.FC = () => {
  const [fristSelectId, setFristSelectId] = useState<number>()
  const [fristSelectName, setFristSelectName] = useState<string>()

  const [secondSelectId, setSecondSelectId] = useState<number>()
  const [secondSelectName, setSecondSelectName] = useState<string>()

  return (
    <Main>
      <TopList setFristSelectId={setFristSelectId} setFristSelectName={setFristSelectName} />
      <LeftList
        fristSelectId={fristSelectId}
        fristSelectName={fristSelectName}
        setSecondSelectName={setSecondSelectName}
        setSecondSelectId={setSecondSelectId}
      />
      <RightList
        fristSelectName={fristSelectName}
        secondSelectId={secondSelectId}
        secondSelectName={secondSelectName}
      />
    </Main>
  )
}
export default DeviceType
