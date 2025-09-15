/*
 * @Author: linqibin
 * @Date: 2024-01-05 08:50:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-24 16:03:19
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Graph } from '@antv/x6'
import styles from './canvas.module.less'
import React from 'react'

interface IProps {
  imageUrl: string
}

interface IRef {
  graph?: Graph
}

const Canvas: React.ForwardRefRenderFunction<IRef, IProps> = ({ imageUrl }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const graph = useRef<Graph>()

  useEffect(() => {
    const { current: container } = containerRef
    if (!container) {
      return
    }
    graph.current = new Graph({
      container,
      autoResize: true,
      grid: false,
      snapline: true,
      mousewheel: {
        enabled: true,
        modifiers: ['ctrl'],
      },
      background: {
        color: '#ffffff',
      },
      scaling: {
        min: 0.5,
        max: 2,
      },
      interacting: {
        nodeMovable: (view) => {
          return view.cell.prop('movable')
        },
      },
    })
  }, [])

  const getImageSize = useCallback((url): Promise<{ width: number; height: number }> => {
    return new Promise((resolve) => {
      const img = new Image()
      img.src = url
      img.onload = () => {
        console.log(img.width, img.height)
        let width = img.width,
          height = img.height
        if (width > 1920) {
          height = (1920 / width) * height
          width = 1920
        }
        resolve({ width, height })
      }
    })
  }, [])

  const createDrawing = useCallback(async () => {
    if (!graph.current) {
      return
    }
    const { width, height } = await getImageSize(imageUrl)
    const node = graph.current.createNode({
      shape: 'image',
      x: 0,
      y: 0,
      width,
      height,
      imageUrl,
      movable: false,
    })
    graph.current.resetCells([node])
    graph.current.centerContent()
    graph.current.zoomToFit({ padding: 0 })
  }, [getImageSize, imageUrl])

  useEffect(() => {
    createDrawing()
  }, [createDrawing])

  useImperativeHandle(ref, () => ({
    graph: graph.current,
  }))
  return (
    <div className={styles.canvas} id="canvas">
      <div ref={containerRef} style={{ flex: 1 }} />
    </div>
  )
}
export default React.forwardRef(Canvas)
