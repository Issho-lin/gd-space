/*
 * @Author: liuyue
 * @Date: 2022-05-27 09:20:30
 * @LastEditors: liuyue
 * @LastEditTime: 2025-02-14 15:02:28
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import Logo from '@/assets/img/ioc/logo_2.png'
// import { useModel } from 'umi'
import OrgTree from '@/layouts/orgTree'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import MapChart from './mapChart'
// import AMap from './map/index'
import Weather from './weather'
import { useBoxInfo } from './const'
import cx from 'classnames'
import styles from './index.vw.module.less'
import { useUserResStore } from '@store/user'
import { withAMap } from '@/hoc'
import { BIGuide } from '@components'

const Clock: React.FC = () => {
  const [hour, min, sec] = dayjs().format('HH:mm:ss').split(':')
  const [, update] = useReducer((x) => (x % 2) + 1, 0)

  useEffect(() => {
    let timer = window.setInterval(update, 1000)
    return () => {
      clearInterval(timer)
      timer = 0
    }
  }, [])

  return (
    <div className={styles.clock}>
      {hour}:{min}:{sec}
    </div>
  )
}

const showHead = false

const IocCenter: React.FC = () => {
  // const { showHead } = useModel('useHead')

  // const { fetchUserResOrg, logoInfo, curOrg, orgTree } = useModel('useOrgRes')
  const { getUserRes, curOrg, resOrg: orgTree, logoInfo } = useUserResStore()

  const type = useMemo(() => {
    console.log(curOrg.orgType)
    if (curOrg.orgType === '1') {
      return curOrg.groupType === 'group' ? 1 : 2
    }
    return 0
  }, [curOrg.groupType, curOrg.orgType])

  const [boxInfo] = useBoxInfo(type)

  const [orgList, setOrgList] = useState<
    {
      orgName: string
      projectCount: number
    }[]
  >([])

  const [projectInfo, setProjectInfo] = useState<{
    projectSum: number
    clientSum: number
  }>({
    projectSum: 0,
    clientSum: 0,
  })

  const getProjectData = useCallback((data) => {
    setOrgList(data.orgList)
    setProjectInfo({
      projectSum: data.projectSum,
      clientSum: data.clientSum,
    })
  }, [])

  useEffect(() => {
    getUserRes()
  }, [getUserRes])

  return (
    <div
      className={cx(styles['ioc-layout'], { [styles.project_layout]: `${curOrg.orgType}` === '0' })}
    >
      <div className={type !== 0 ? styles.topCover : styles.topProjCover} />
      {type === 0 && <div className={styles.leftCover} />}
      {type === 0 && <div className={styles.rightCover} />}

      <div className={styles.header} style={{ userSelect: showHead ? 'none' : 'auto' }}>
        <div className={styles.title} />
        <div
          className={styles.info}
          style={{ justifyContent: !showHead ? 'space-between' : 'flex-end' }}
        >
          <div className={styles.left} style={{ display: !showHead ? 'flex' : 'none' }}>
            <div className={styles['logo-container']}>
              <div className={styles.logo} />
            </div>
            <div className={styles.name} title={logoInfo?.companyName}>
              {logoInfo?.companyName || '智慧空间操作系统'}
            </div>
            <OrgTree
              curOrg={curOrg}
              orgTree={orgTree}
              updata={getUserRes}
              showIcon={false}
              className={styles['ioc-org-tree']}
            />
          </div>

          <div className={styles.right}>
            <BIGuide />
            <div className={styles.data}> {dayjs().format('YYYY年MM月DD日')}</div>
            <Clock />
            <div className={styles.weather}>
              <Weather />
            </div>
          </div>
        </div>
      </div>

      <MapChart type={type} getData={getProjectData} />
      {/* <AMap type={type} /> */}
      {React.cloneElement(boxInfo.C.comp, { projectInfo })}
      <div className={styles['ioc-l']}>
        <div
          className={styles.ioc_l_t}
          style={{ height: boxInfo.LT.height, backgroundImage: `url(${boxInfo.LT.bgi})` }}
        >
          <div className={styles.title}>
            <span className={styles.text}>{boxInfo.LT.title}</span>
            <span className={styles.unit}>{boxInfo.LT.unit}</span>
          </div>
          {type === 1
            ? React.cloneElement(boxInfo.LT.comp, { data: orgList?.reverse() })
            : boxInfo.LT.comp}
        </div>
        <div
          className={styles.ioc_l_c}
          style={{ height: boxInfo.LC.height, backgroundImage: `url(${boxInfo.LC.bgi})` }}
        >
          <div className={styles.title}>
            <span className={styles.text}>{boxInfo.LC.title}</span>
            <span className={styles.unit}>{boxInfo.LC.unit}</span>
          </div>
          {boxInfo.LC.comp}
        </div>
        <div
          className={styles.ioc_l_b}
          style={{ height: boxInfo.LB.height, backgroundImage: `url(${boxInfo.LB.bgi})` }}
        >
          <div className={styles.title}>
            <span className={styles.text}>{boxInfo.LB.title}</span>
            <span className={styles.unit}>{boxInfo.LB.unit}</span>
          </div>
          {boxInfo.LB.comp}
        </div>
      </div>

      <div className={styles['ioc-r']}>
        <div
          className={styles.ioc_r_t}
          style={{ height: boxInfo.RT.height, backgroundImage: `url(${boxInfo.RT.bgi})` }}
        >
          <div className={styles.title}>
            <span className={styles.text}>{boxInfo.RT.title}</span>
            <span className={styles.unit}>{boxInfo.RT.unit}</span>
          </div>
          {boxInfo.RT.comp}
        </div>
        <div
          className={styles.ioc_r_c}
          style={{ height: boxInfo.RC.height, backgroundImage: `url(${boxInfo.RC.bgi})` }}
        >
          <div className={styles.title}>
            <span className={styles.text}>{boxInfo.RC.title}</span>
            <span className={styles.unit}>{boxInfo.RC.unit}</span>
          </div>
          {boxInfo.RC.comp}
        </div>
        <div
          className={styles.ioc_r_b}
          style={{ height: boxInfo.RB.height, backgroundImage: `url(${boxInfo.RC.bgi})` }}
        >
          <div className={styles.title}>
            <span className={styles.text}>{boxInfo.RB.title}</span>
            <span className={styles.unit}>{boxInfo.RB.unit}</span>
          </div>
          {boxInfo.RB.comp}
        </div>
      </div>

      <div className={styles['ioc-b']} style={{ height: boxInfo.B.height }}>
        <div className={styles.title}>
          <span className={styles.text}>{boxInfo.B.title}</span>
          <span className={styles.unit}>{boxInfo.B.tunit}</span>
        </div>
        {boxInfo.B.comp}
      </div>
    </div>
  )
}

export default withAMap(IocCenter)
