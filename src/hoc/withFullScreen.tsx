/*
 * @Author: linqibin
 * @Date: 2021-12-22 17:09:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-13 11:14:24
 * @Description: 全屏
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { cloneElement, useCallback, useEffect, useImperativeHandle, useMemo } from 'react'
import throttle from 'lodash/throttle'
import { useScreenNodeStore } from '@store/screenNode'

interface PropsType extends JSX.IntrinsicAttributes {
  el?: HTMLElement | null
  onClick?: (isFull: boolean) => void
  onCheck?: (isFull: boolean, el?: HTMLElement | null) => void
}

export function useChcekFull() {
  const checkFull = useCallback(() => {
    // console.log({
    //   'window.innerWidth': window.innerWidth,
    //   'screen.width': screen.width,
    //   'window.innerHeight': window.innerHeight,
    //   'screen.height': screen.height,
    // })
    // return window.innerWidth == screen.width && window.innerHeight == screen.height

    // firfox
    if (document.mozFullScreen !== undefined) {
      return document.mozFullScreen
    }
    // chrome, edge window.innerWidth == screen.width && window.innerHeight == screen.height
    if (document.webkitIsFullScreen !== undefined) {
      return document.webkitIsFullScreen
    }
    // ie
    return document.msFullscreenElement !== null
  }, [])
  return {
    checkFull,
  }
}
const withFullScreen = (node: React.ReactElement) => {
  return React.forwardRef(
    ({ el = document.documentElement, onClick, onCheck, ...props }: PropsType, ref: any) => {
      const { nodes, addNode, delNode } = useScreenNodeStore()
      const { checkFull } = useChcekFull()
      const handleClick = useMemo(() => {
        return throttle(
          () => {
            try {
              const isFull = nodes.findIndex((v) => v === el) !== -1
              console.log(isFull, nodes)

              if (onClick?.(isFull)) {
                return
              }

              if (isFull) {
                // 退出全屏
                delNode()
                const doc = document
                const efs =
                  doc.exitFullscreen ||
                  doc.webkitCancelFullScreen ||
                  doc.mozCancelFullScreen ||
                  doc.msExitFullscreen
                if (efs) {
                  efs.call(doc)
                }
                onCheck?.(false, el)
              } else {
                if (!el) {
                  return
                }
                addNode(el)
                // 全屏
                const rfs =
                  el.requestFullscreen ||
                  el.webkitRequestFullScreen ||
                  el.mozRequestFullScreen ||
                  el.msRequestFullscreen
                if (rfs) {
                  rfs.call(el)
                }
                onCheck?.(true, el)
              }
            } catch (err) {
              console.error(err)
            }
          },
          500,
          {
            trailing: false,
          },
        )
      }, [nodes, onClick, el, delNode, onCheck, addNode])

      const onResize = useMemo(() => {
        return throttle(
          () => {
            const isFull = checkFull()
            // console.log({ isFull })
            // const isFull = nodes.findIndex((v) => v === el) !== -1
            console.log('onResize...', isFull)
            onCheck?.(isFull, el)
            if (!isFull) delNode()
          },
          500,
          { trailing: false },
        )
      }, [checkFull, delNode, el, onCheck])

      useEffect(() => {
        window.addEventListener('resize', onResize)
        return () => {
          window.removeEventListener('resize', onResize)
        }
      }, [onResize])

      useImperativeHandle(ref, () => ({
        handleClick,
      }))

      return cloneElement(node, { ...props, onClick: handleClick })
    },
  )
}
export default withFullScreen
