/*
 * @Author: liuyue
 * @Date:  2023-02-13 16:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 10:41:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { SelectWithCache, SubTitle } from '@/components'
import { useApi } from '@/hooks'
import MainWithCard from '@/layouts/withCard'
import { useEffect, useState } from 'react'
import AllPie from './allPie'
import Bar from './bar'
import BarStack from './barStack'
import styles from './index.module.less'
import Line from './line'
import Pie from './pie'

const AlarmRecord: React.FC = () => {
  const [projectId, setProjectId] = useState()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  return (
    <MainWithCard content={<div className={styles.content} />} className={styles['passenger-flow']}>
      <SelectWithCache
        options={projectOptions}
        placeholder="请选择项目"
        style={{ width: 240 }}
        value={projectId}
        cacheKey="selectedCache-running"
        onChange={(v) => {
          setProjectId(v)
        }}
        initValue={true}
      />
      <div style={{ marginBottom: 14 }} />
      <div className={styles.top}>
        <div className={styles.top_left}>
          <SubTitle>总电量</SubTitle>
          <AllPie projectId={projectId} />
        </div>
        <div className={styles.top_right}>
          <SubTitle>电量运行统计</SubTitle>
          <Bar projectId={projectId} />
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.bottom_left}>
          <SubTitle>空调电量统计</SubTitle>
          <Pie projectId={projectId} businessCode={'AIR_POWER'} />
        </div>
        <div className={styles.bottom_center}>
          <SubTitle>照明电量统计</SubTitle>
          <Line projectId={projectId} businessCode={'LIGHTING_POWER'} />
        </div>
        <div className={styles.bottom_right}>
          <SubTitle>其他电量统计</SubTitle>
          <BarStack projectId={projectId} businessCode={'OTHER_POWER'} />
        </div>
      </div>
    </MainWithCard>
  )
}
export default AlarmRecord
