/* eslint-disable react/no-array-index-key */
/*
 * @Author: linqibin
 * @Date: 2024-12-11 10:46:26
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-20 09:45:45
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/withFixedLeft'
import Tree from './screenTree'
import { useEffect, useMemo, useRef, useState } from 'react'
import { SplitScreen } from '@/pages/community/security/monitor/screen/split'
import styles from './picture.module.less'
import { withFullScreen } from '@/hoc'
import { Back, Icon } from '@components'
import { useVideoFull } from '@/pages/community/security/device/player'
import cx from 'classnames'
import { useApi, useLocation } from '@hooks'
import { useSplitScreen } from '@store/splitScreen'
import { useNavigate } from 'react-router-dom'
import { useProjectStore } from '@store/projects'
import { Empty, Row, Image } from 'antd'
import Header from './header'
import { useUserStore } from '@store/user'

const FullScreen = withFullScreen(<Icon name="fullPage" size={18} color="#222121" />)

// const splitConfig = [1, 4, 9, 12]

const SplitScreenPicture: React.FC = () => {
  const { useProjectInfo } = useApi('Project')
  const { getProjectInfo, projectInfo } = useProjectInfo()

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

  useEffect(() => {
    if (!projectId) {
      return
    }
    getProjectInfo({ projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageNum, projectId, splitCount])

  const imagePath = useUserStore((state) => state.imagePath)

  const pictureUrls = useMemo(() => {
    if (!projectInfo?.projectImg) {
      return []
    }
    return projectInfo.projectImg.split(',').map((item) => imagePath + item)
  }, [imagePath, projectInfo?.projectImg])

  useEffect(() => {
    if (pictureUrls.length > 1) {
      setSplitCount(4)
    } else {
      setSplitCount(1)
    }
    setTimeout(() => {
      getSplitSize()
    }, 100)
  }, [getSplitSize, setSplitCount, pictureUrls.length])

  const navigate = useNavigate()

  const onBack = () => {
    if (query.full === '1') {
      navigate('/shwy/monitor-project?orgId=' + query.orgId)
    } else {
      navigate('/community/security-monitor-project?orgId=' + query.orgId)
    }
  }

  const [visible, setVisible] = useState(false)
  const [current, setCurrent] = useState(0)
  const onVisibleChange = (index: number) => {
    setVisible(true)
    setCurrent(index)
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
            </div>
            <div className={styles.icons}>
              <FullScreen onCheck={onCheckFull} onClick={onClickFull} />
            </div>
          </h3>
          <SplitScreen
            style={{ height: 'calc(100% - 62px)' }}
            fixCount={pictureUrls.length > 1 ? 4 : 1}
            itemStyle={{ backgroundColor: '#191919' }}
          >
            {pictureUrls.length > 0 ? (
              pictureUrls.map((item, index) => (
                <div key={index} className={styles.cell}>
                  <Image
                    width="100%"
                    height="100%"
                    style={{ objectFit: 'cover' }}
                    preview={{
                      visible: false,
                      onVisibleChange: () => {
                        onVisibleChange(index)
                      },
                    }}
                    src={item}
                  />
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
      <Image.PreviewGroup
        preview={{
          visible,
          onVisibleChange: () => setVisible((pre) => !pre),
          current,
          onChange: setCurrent,
          maskStyle: { backgroundColor: 'rgba(0, 0, 0, 1)' },
        }}
        items={pictureUrls}
      />
    </>
  )
}
export default SplitScreenPicture
