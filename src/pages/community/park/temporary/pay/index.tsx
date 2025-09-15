/*
 * @Author: linqibin
 * @Date: 2022-02-14 11:44:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-20 11:58:54
 * @Description: 临停缴费
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import ListInfo from './listInfo'
// import Pay from './pay'
import { useApi } from '@/hooks'
import { useEffect, useState } from 'react'
import Main from '@/layouts/main'

const ParkTemporaryPay: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { projectOptions, fetchProjectOptions } = useFetchProjectOptionsApi() //项目下拉

  const [isUpdata] = useState(false)

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  return (
    <Main>
      {/* <SubTitle style={{ paddingTop: 25, marginBottom: 33 }}>临停缴费</SubTitle> */}
      {/* <Pay projectOptions={projectOptions} setUpdata={setUpdata} /> */}
      <ListInfo projectOptions={projectOptions} isUpdata={isUpdata} />
    </Main>
  )
}
export default ParkTemporaryPay
