/*
 * @Author: linqibin
 * @Date: 2021-12-14 09:58:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 14:16:31
 * @Description: 页签
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '@/components'
// import { useModel, withRouter, history } from 'umi'
import { useResize } from '@/hooks'
import cx from 'classnames'
import styles from './tabs.module.less'
import { useLocation, useNavigate } from 'react-router-dom'
import { useTabsStore } from '@store/tabs'
import { useSubMenuStore } from '@store/menu'
// import type { RouteComponentProps } from 'react-router-dom'

const Tabs: React.FC = () => {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // const { collapsed } = useModel('useCollapse')
  // const { tabs, removeTab } = useModel('useTabs')
  // const { subMenu } = useModel('useMenu')
  const collapsed = useSubMenuStore(state => state.collapsed)
  const { tabs, removeTab } = useTabsStore()
  const subMenu = useSubMenuStore(state => state.subMenu)

  const listRef = useRef<HTMLUListElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const contextMenuRef = useRef<HTMLDivElement>(null)
  const [isScroll, setIsScroll] = useState(false)

  const handleIfScroll = useCallback(() => {
    const el = listRef.current
    if (!el) {
      return
    }
    setTimeout(() => {
      setIsScroll(el.scrollWidth > el.clientWidth)
    }, 100)
  }, [])

  const handlePrev = useCallback(() => {
    const el = scrollRef.current
    if (!el) {
      return
    }
    el.scrollTo({
      left: el.scrollLeft - el.clientWidth,
      behavior: 'smooth',
    })
  }, [])

  const handleNext = useCallback(() => {
    const el = scrollRef.current
    if (!el) {
      return
    }
    el.scrollTo({
      left: el.scrollLeft + el.clientWidth,
      behavior: 'smooth',
    })
  }, [])

  const isInViewPort = useCallback((element: HTMLLIElement) => {
    const el = scrollRef.current
    if (!el) {
      return false
    }
    const viewWidth = el.clientWidth
    const { left } = element.getBoundingClientRect()
    const leftMin = 190
    const leftMax = 190 + viewWidth - element.clientWidth - 40
    if (left < leftMin || left > leftMax - 40) {
      element.scrollIntoView({
        behavior: 'smooth',
        inline: 'nearest',
      })
    }
  }, [])

  const activeIndex = useMemo(() => {
    const index = tabs.findIndex((item) => {
      return item.resUrl === pathname.replace(/\/(\d+)$/g, '')
    })
    return index
  }, [pathname, tabs])

  const handleClose = useCallback(
    (e, item, index) => {
      e.preventDefault()
      e.stopPropagation()
      removeTab(item.resId)
      if (activeIndex === index) {
        if (index > 0) {
          navigate(tabs[activeIndex - 1].resUrl)
        } else {
          navigate(tabs[1].resUrl)
        }
      }
    },
    [activeIndex, navigate, removeTab, tabs],
  )

  useEffect(() => {
    handleIfScroll()
  }, [handleIfScroll, tabs, collapsed])

  useEffect(() => {
    const el = listRef.current
    if (el) {
      const list = el.childNodes
      const node: any = list[activeIndex]
      if (node) {
        setTimeout(() => {
          isInViewPort(node)
        }, 300)
      }
    }
  }, [activeIndex, isInViewPort])

  useResize(handleIfScroll)

  const [contextMenuShow, setContextMenuShow] = useState(false)
  const [top, setTop] = useState(0)
  const [left, setLeft] = useState(0)
  const [selectID, setSelectId] = useState(null) //右键点击选中标签的ID
  const [selectIndex, setSelectIndex] = useState(0) //右键点击选中标签的Index

  const handleContextMenu = useCallback(
    (event) => {
      const el = listRef.current

      const path = event.path || (event.composedPath && event.composedPath()) // FireFox和Safari兼容event.path
      if (event.button !== 2 || path[3] !== el) return //如果不是右键或者不是点击的标签

      event.preventDefault()
      setSelectId(event.target.id.split('?')[0])
      setSelectIndex(parseInt(event.target.id.split('?')[1], 10))
      const leftWidth = collapsed ? 50 : 170
      const clickX = event.clientX - leftWidth + 10
      const screenW = window.innerWidth - leftWidth
      const rootW = 146

      if (screenW - clickX > rootW) {
        setLeft(clickX)
      } else {
        setLeft(clickX - rootW)
      }

      setTop(38)
      setContextMenuShow(true)
    },
    [collapsed],
  )

  const removeContextMenu = useCallback((event) => {
    const el = listRef.current

    const path = event.path || (event.composedPath && event.composedPath())
    if ((path[3] === el && event.button === 2) || event.target === contextMenuRef.current) return //如果是右键点击标签或者点击的是右键菜单

    setContextMenuShow(false)
  }, [])

  useEffect(() => {
    const el = listRef.current
    el?.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('mousedown', removeContextMenu)

    return () => {
      el?.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('mousedown', removeContextMenu)
    }
  }, [handleContextMenu, removeContextMenu])

  //关闭其他标签
  const handleCloseOtherTabs = useCallback(
    (e) => {
      e.preventDefault()
      e.stopPropagation()

      tabs.map((item) => {
        if (item.resId !== selectID) {
          removeTab(item.resId)
        }
      })

      if (activeIndex !== selectIndex) {
        navigate(tabs[selectIndex]?.resUrl)
      }

      setContextMenuShow(false)
    },
    [activeIndex, navigate, removeTab, selectID, selectIndex, tabs],
  )
  return (
    <div
      className={styles.tabs}
      style={{
        width:
          subMenu?.length > 0 ? (!collapsed ? 'calc(100% - 194px)' : 'calc(100% - 50px)') : '100%',
      }}
    >
      <div className={styles['tabs-container']} style={{ paddingLeft: isScroll ? 20 : 0 }}>
        {isScroll && (
          <>
            <div className={styles['prev-indicator']} onClick={handlePrev}>
              <Icon name="prev" />
            </div>
            <div className={styles['next-indicator']} onClick={handleNext}>
              <Icon name="next" />
            </div>
          </>
        )}
        <div ref={scrollRef} className={styles['tabs-scroll']}>
          <ul ref={listRef} className={styles['tab-list']}>
            {tabs.map((item, index) => (
              <li
                key={item.resId}
                className={cx(
                  styles['tab-item'],
                  { [styles.active]: activeIndex === index },
                  { [styles.prev]: activeIndex - 1 === index },
                  { [styles.next]: activeIndex + 1 === index },
                )}
                onClick={() => {
                  if (activeIndex !== index) {
                    navigate(item.resUrl)
                  }
                }}
              >
                <div className={styles.text}>
                  <a id={item.resId + '?' + index}>{item.resName}</a>
                  {tabs.length > 1 && (
                    <span className={styles.close} onClick={(e) => handleClose(e, item, index)}>
                      <Icon name="close" />
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {contextMenuShow && (
        <div
          ref={contextMenuRef}
          className={styles.contextMenu}
          style={{ top: top, left: left }}
          onClick={(e) => handleCloseOtherTabs(e)}
        >
          关闭其他标签页
        </div>
      )}
    </div>
  )
}
export default Tabs
