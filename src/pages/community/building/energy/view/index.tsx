/*
 * @Author: linqibin
 * @Date: 2022-04-28 15:38:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:48:46
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import MainWithCard from '@/layouts/withCard'
import Filter from './filter'
import Title from './title'
import CurrentEnergy from './current'
import SystemEnergy from './system'
import AreaEnergy from './area'
import FocusDeviceEnergy from './focus'
import styles from './index.module.less'
import { useEffect, useState } from 'react'
import { useApi } from '@/hooks'

const BuildingEnergyView: React.FC = () => {
  const { useTotalEnergyAPi, useAreaEnergyAPi, useFocusEnergyAPi, useTypeEnergyAPi } =
    useApi('BuildingEnergy')
  const { totalEnergy, fetchTotalEnergy } = useTotalEnergyAPi()
  const { areaEnergy, fetchAreaEnergy } = useAreaEnergyAPi()
  const { focusEnergy, fetchFocusEnergy } = useFocusEnergyAPi()
  const { typeEnergy, fetchTypeEnergy } = useTypeEnergyAPi()

  const [filter, setFilter] = useState({
    energyTypeId: undefined,
    date: '',
    type: 3,
    projectId: undefined,
  })

  useEffect(() => {
    if (filter?.energyTypeId && filter?.date && filter?.type && filter?.projectId) {
      fetchTotalEnergy(filter)
      fetchAreaEnergy(filter)
      fetchFocusEnergy(filter)
      fetchTypeEnergy(filter)
    }
  }, [fetchAreaEnergy, fetchFocusEnergy, fetchTotalEnergy, fetchTypeEnergy, filter])

  // const dataName = useMemo(() => {
  //   if (filter.date) {
  //     const year = filter.date.split('-')[0] ? filter.date.split('-')[0] + '年' : ''
  //     const moon = filter.date.split('-')[1] ? filter.date.split('-')[1] + '月' : ''
  //     const day = filter.date.split('-')[2] ? filter.date.split('-')[2] + '日' : ''
  //     return year + moon + day
  //   } else {
  //     return ''
  //   }
  // }, [filter.date])

  return (
    <MainWithCard
      card={<Filter setFilter={setFilter} />}
      content={<div className={styles.content} />}
    >
      <div className={styles.left}>
        <div className={styles['left-top']}>
          {/* <Title>{dataName}能耗统计</Title> */}
          <Title>能耗统计</Title>
          <CurrentEnergy totalEnergy={totalEnergy} type={filter.type} />
        </div>
        <div className={styles['left-bottom']}>
          <Title>重点设备能耗</Title>
          <FocusDeviceEnergy focusEnergy={focusEnergy} type={filter.type} />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles['right-top']}>
          <Title style={{ position: 'absolute', left: 36, top: 20 }}>分系统能耗</Title>
          <SystemEnergy typeEnergy={typeEnergy} type={filter.type} />
        </div>
        <div className={styles['right-bottom']}>
          <Title style={{ position: 'absolute', left: 36, top: 20 }}>分区域能耗</Title>
          <AreaEnergy areaEnergy={areaEnergy} type={filter.type} />
        </div>
      </div>
    </MainWithCard>
  )
}
export default BuildingEnergyView
