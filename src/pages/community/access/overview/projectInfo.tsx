/* eslint-disable react/no-array-index-key */
/*
 * @Author: linqibin
 * @Date: 2022-03-21 08:48:33
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-06 16:45:10
 * @Description: 智慧门禁-门禁概览-项目信息
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useResize, useApi } from '@/hooks'
import Title from './title'
import { Icon } from '@/components'
import cx from 'classnames'
// import { useModel } from 'umi'
import { withLinkAuth } from '@/hoc'
import styles from './projectInfo.module.less'
import { useStyleStore } from '@store/style'
import { requireImage } from '@/utils/tool'
import takeLeft from 'lodash/take'

type PropsType = {
  count?: number
  style?: React.CSSProperties
  version?: number
}

const LinkMore = withLinkAuth(
  <div className={styles.more}>
    <a>更多</a>
  </div>,
)

const ProjectInfo: React.FC<PropsType> = ({ count, style, version }) => {
  const { theme } = useStyleStore()

  const { useProjectApi } = useApi('Project')
  const { fetchProjectList, projectList } = useProjectApi()

  const listRef = useRef<HTMLUListElement>(null)
  const addressRef = useRef<HTMLUListElement>(null)

  const [lastView, setLastView] = useState(0)
  const [isProjectsHover, setIsProjectHover] = useState(false)
  const [isAddressHover, setIsAddressHover] = useState(false)
  const getLastView = useCallback(() => {
    const { current: el } = listRef
    if (!el) {
      return
    }
    const childNodes = Array.from(el.children) as HTMLLIElement[]
    for (let i = 0; i < childNodes.length; i++) {
      const { offsetTop } = childNodes[i]
      if (offsetTop >= el.clientHeight) {
        setLastView(i - 1)
        break
      }
    }
  }, [])

  const getLastAddress = useCallback(() => {
    const { current: el } = addressRef
    if (!el) {
      return
    }
    const childNodes = Array.from(el.children) as HTMLLIElement[]
    for (let i = 0; i < childNodes.length; i++) {
      const { offsetTop } = childNodes[i]
      if (offsetTop >= 92) {
        if (i === 4) {
          el.style.maxHeight = '98px'
        } else {
          el.style.maxHeight = '92px'
        }
        break
      }
    }
  }, [])

  const handleResize = useCallback(() => {
    getLastView()
    getLastAddress()
  }, [getLastAddress, getLastView])

  useResize(handleResize, true)

  const list = useMemo(() => {
    return projectList.sort((a, b) => a.projectName.length - b.projectName.length)
  }, [projectList])

  useEffect(() => {
    if (!count) {
      return
    }
    fetchProjectList({
      pageNum: 1,
      pageSize: count,
    })
  }, [count, fetchProjectList])

  return (
    <div className={cx(styles[`version-${version}`])}>
      <div className={styles.projects} style={style}>
        <div className={styles.icon}>
          {/* {version === 2 ? (
            <img src={requireImage('@/assets/img/community/project.png')} alt="" />
          ) : theme === 'dark' ? (
            <img src={requireImage('@/assets/img/community/building/OverDark.png')} alt="" />
          ) : (
            <img src={requireImage('@/assets/img/community/icon-6.png')} alt="" />
          )} */}
          <img src={requireImage('@/assets/img/overview/project.png')} alt="" />
        </div>
        <ul
          ref={listRef}
          className={styles['name-list']}
          onMouseEnter={() => {
            setIsProjectHover(true)
          }}
          onMouseLeave={() => {
            setIsProjectHover(false)
          }}
        >
          {takeLeft(list, 4).map((item, index) => {
            // const isLastViewItem = lastView > 0 && index === lastView
            return (
              <li
                key={item.projectId}
                className={styles['name-list-item']}
                // className={cx(styles['name-list-item'], {
                //   [styles['last-view-item']]: isLastViewItem,
                // })}
                // style={{ display: lastView > 0 && index > lastView ? 'none' : 'inline-block' }}
              >
                {item.projectName}
                {/* {isLastViewItem && (
                  <span className={styles['overflow-item']}>
                    <Icon name="overflow" color={theme === 'dark' ? '#EFEFEF' : '#3C3C3C'} />
                  </span>
                )} */}
              </li>
            )
          })}
          <li className={styles['name-list-item']}>
            <Icon name="overflow" color={theme === 'dark' ? '#EFEFEF' : '#3C3C3C'} />
          </li>
        </ul>
      </div>
      <Title>项目地址</Title>
      <div className={styles['project-address']}>
        <ul
          ref={addressRef}
          className={styles['address-list']}
          onMouseEnter={() => setIsAddressHover(true)}
          onMouseLeave={() => setIsAddressHover(false)}
        >
          {takeLeft(list, 4).map((item) => (
            <li key={item.projectId} className={styles['address-list-item']}>
              <span className={styles.name}>
                <span className={styles.nameVal}>{item.projectName}:</span>
              </span>
              <span className={styles.address}>{item.regionInfo + item.street}</span>
            </li>
          ))}
        </ul>
        {/* <LinkMore resCode="setting.project" url="/setting/project" /> */}
      </div>
      {isProjectsHover && projectList.length > 1 && (
        <div
          className={styles['project-tags-hover']}
          onMouseEnter={() => setIsProjectHover(true)}
          onMouseLeave={() => setIsProjectHover(false)}
        >
          <div className={styles.incontent}>
            {list.map((item) => (
              <span key={item.projectId} className={styles['project-tag']}>
                {item.projectName}
              </span>
            ))}
          </div>
        </div>
      )}
      {isAddressHover && list.length > 1 && (
        <div
          className={styles['address-list-hover']}
          onMouseEnter={() => setIsAddressHover(true)}
          onMouseLeave={() => setIsAddressHover(false)}
        >
          <div className={styles.incontent}>
            {list.map((item) => (
              <div key={item.projectId} className={styles.item}>
                <span className={styles.name}>{item.projectName}：</span>
                <span className={styles.address}>{item.regionInfo + item.street}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
export default ProjectInfo
