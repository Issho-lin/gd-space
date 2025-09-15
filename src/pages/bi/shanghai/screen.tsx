/*
 * @Author: linqibin
 * @Date: 2024-12-11 10:46:26
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-02 10:50:52
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/withFixedLeft'
import Tree from './screenTree'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SplitScreen } from '@/pages/community/security/monitor/screen/split'
import styles from './screen.module.less'
import { withFullScreen } from '@/hoc'
import { Back, Icon } from '@components'
import { useVideoFull } from '@/pages/community/security/device/player'
import cx from 'classnames'
import noSigal from '@/assets/img/community/noSignal.png'
import { useApi, useLocation } from '@hooks'
import Video from '@/pages/setting/platform/electronicMap/monitor/screen/video'
import { useSplitScreen } from '@store/splitScreen'
import { useNavigate } from 'react-router-dom'
import { useProjectStore } from '@store/projects'
import { Empty, Row } from 'antd'
import Header from './header'

const FullScreen = withFullScreen(<Icon name="fullPage" size={18} color="#222121" />)

// const splitConfig = [1, 4, 9, 12]

const SplitScreenMonitor: React.FC = () => {
  const { useSecurityDeviceApi } = useApi('SecurityDevice')
  const { fetchDeviceList, deviceList } = useSecurityDeviceApi()

  const projectMap = useProjectStore((state) => state.projectMap)

  const { query } = useLocation<{ projectId: number; orgId: string; full: string }>()

  const [projectId, setProjectId] = useState<number>()
  const [pageNum, setPageNum] = useState(1)

  const projectName = useMemo(() => {
    if (!projectId) {
      return ''
    }
    return projectMap.get(projectId)
  }, [projectId, projectMap])

  const onChangeProject = (node) => {
    setProjectId(node.orgId)
    setPageNum(1)
  }

  const contentRef = useRef<HTMLDivElement>(null)

  const { isFull, onCheckFull, onClickFull } = useVideoFull()

  const { splitCount, setSplitCount, getSplitSize } = useSplitScreen()

  // const pageTotal = useMemo(() => {
  //   return Math.ceil(total / splitCount)
  // }, [splitCount, total])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchDeviceList({
      projectId,
      pageNum,
      pageSize: 1000,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageNum, projectId, splitCount])

  const videoUrls = useMemo(() => {
    // let res = [...videoArr].splice(splitCount * (pageNum - 1), splitCount)
    // let res = [...deviceList]
    // const diff = splitCount - res.length
    // if (diff > 0) {
    //   res = res.concat(new Array(diff).fill(0))
    // }
    // return res
    return deviceList
  }, [deviceList])

  // const onPrev = () => {
  //   if (pageNum <= 1) {
  //     return
  //   }
  //   setPageNum((p) => p - 1)
  //   setTimeout(() => {
  //     getSplitSize()
  //   }, 0)
  // }

  // const onNext = () => {
  //   if (pageNum >= pageTotal) {
  //     return
  //   }
  //   setPageNum((p) => p + 1)
  //   setTimeout(() => {
  //     getSplitSize()
  //   }, 0)
  // }

  // const onSplit = (v: number) => {
  //   setSplitCount(v)
  //   setPageNum(1)
  //   setTimeout(() => {
  //     getSplitSize()
  //   }, 100)
  // }

  useEffect(() => {
    if (videoUrls.length > 1) {
      setSplitCount(4)
    } else {
      setSplitCount(1)
    }
    setTimeout(() => {
      getSplitSize()
    }, 100)
  }, [getSplitSize, setSplitCount, videoUrls.length])

  const navigate = useNavigate()

  const onBack = () => {
    if (query.full === '1') {
      navigate('/shwy/monitor-project?orgId=' + query.orgId)
    } else {
      navigate('/community/security-monitor-project?orgId=' + query.orgId)
    }
  }

  return (
    <>
      <Header className={styles.header} />
      <Layout
        tree={<Tree onChange={onChangeProject} />}
        contentClass={cx(styles.content, { [styles['full-screen']]: isFull })}
        treeContainerClass={styles.tree_content}
        className={styles['full-layout']}
        width={250}
      >
        <div
          id="split-screen-content"
          ref={contentRef}
          style={{ height: '100%', position: 'relative' }}
        >
          <h3 className={styles.split_header}>
            <div className={styles.pagination}>
              {!!query.projectId && (
                <Back onBack={onBack} text="返回" dir="rtl" className={styles.back} />
              )}
              <span className={styles.project_name}>{projectName}</span>
              {/* <Icon
              name="pre_screen"
              className={cx({ [styles.disabled]: pageNum <= 1 })}
              onClick={onPrev}
            />
            <span className={styles.page_num}>{pageNum}</span>
            <Icon
              name="next_screen"
              className={cx({ [styles.disabled]: pageNum >= pageTotal })}
              onClick={onNext}
            />
            <span className={styles.page_size}>共{pageTotal}屏</span> */}
            </div>
            <div className={styles.icons}>
              {/* <SplitSelector
              onSplit={onSplit}
              // @ts-ignore
              getPopupContainer={() => contentRef.current}
              splitConfig={splitConfig}
            /> */}
              <FullScreen onCheck={onCheckFull} onClick={onClickFull} />
            </div>
          </h3>
          <SplitScreen
            style={{ height: 'calc(100% - 62px)' }}
            fixCount={videoUrls.length > 1 ? 4 : 1}
            itemStyle={{ backgroundColor: '#191919' }}
          >
            {videoUrls.length > 0 ? (
              videoUrls.map((item, index) => (
                <div key={item.id ?? index} className={styles.cell}>
                  {item.id ? (
                    <Video id={item.id} name={item.deviceName} />
                  ) : (
                    <img src={noSigal} className={styles.empty} />
                  )}
                </div>
              ))
            ) : (
              <Row justify="center" align="middle" style={{ height: '100%' }}>
                <Empty />
              </Row>
            )}
          </SplitScreen>
        </div>
      </Layout>
    </>
  )
}
export default SplitScreenMonitor
