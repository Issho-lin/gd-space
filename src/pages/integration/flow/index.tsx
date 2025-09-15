/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:30:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-13 14:51:33
 * @Description: 集成系统-客流统计
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { SelectWithCache, SubTitle, Title } from '@/components'
import Device from './device.new'
import History from './history'
import Current from './current'
import Statis from './statis'
import Card from './card'
import styles from './index.module.less'
import Main from '@/layouts/main'
import { Divider } from 'antd'
import { useApi } from '@hooks'
import { useEffect, useState } from 'react'

const PassengerFlow: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [projectId, setProjectId] = useState<number>()

  return (
    <Main>
      <Title supplement={['客流统计']}>
        <SelectWithCache
          options={projectOptions}
          initValue
          value={projectId}
          onChange={setProjectId}
        />
      </Title>
      <Divider style={{ marginTop: 0 }} />
      <div className={styles.page}>
        <div className={styles.left}>
          <div className={styles.left_top}>
            <Card projectId={projectId} />
          </div>
          <div className={styles.left_center}>
            <SubTitle showIndicator={false}>实时客流数据</SubTitle>
            <Current projectId={projectId} />
          </div>
          <div className={styles.left_bottom}>
            <SubTitle showIndicator={false}>进出口客流数据</SubTitle>
            <Device projectId={projectId} />
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.right_top}>
            <SubTitle showIndicator={false}>历史客流数据</SubTitle>
            <History projectId={projectId} />
          </div>
          <div className={styles.right_bottom}>
            <SubTitle showIndicator={false}>区域流量统计</SubTitle>
            <Statis projectId={projectId} />
          </div>
        </div>
      </div>
    </Main>
  )
}
export default PassengerFlow
