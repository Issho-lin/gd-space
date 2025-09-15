/*
 * @Author: linqibin
 * @Date: 2023-06-30 18:11:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 14:21:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { createContext, useContext, useState } from 'react'
import type { SortableContainerProps } from 'react-sortable-hoc'
import cx from 'classnames'
import styles from './Sortable.module.less'

interface ICTX {
  onSortEnd?: (params: { newIndex: number; oldIndex: number }) => void
}
const Context = createContext<ICTX>({})

// eslint-disable-next-line @typescript-eslint/ban-types
export const sortableElement = <P extends { index: number }>(WrappedComponent: React.FC<P>) => {
  return (props: P) => {
    const ctx = useContext(Context)
    const [pos, setPos] = useState('')

    const onDragStart = (e: React.DragEvent<HTMLDivElement>) => {
      console.log(e, props.index)
      e.dataTransfer.setData('index', `${props.index}`)
    }
    const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      console.log(e)
      const { x, width } = e.currentTarget.getBoundingClientRect()
      if (e.clientX - x < width / 2) {
        console.log('before')
        setPos('before')
      } else {
        console.log('after')
        setPos('after')
      }
    }

    const onDragLeave = () => {
      setPos('')
    }

    const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
      const oldIndex = +e.dataTransfer.getData('index')
      let newIndex = oldIndex
      if (pos === 'before') {
        newIndex = props.index
      } else if (pos === 'after') {
        newIndex = props.index + 1
      }
      console.log(oldIndex, newIndex)
      ctx.onSortEnd?.({ oldIndex, newIndex })
      setPos('')
    }

    return (
      <div
        draggable
        style={{ display: 'inline-block' }}
        className={cx(styles[pos], styles['drag-item'])}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <WrappedComponent {...props} />
      </div>
    )
  }
}

// eslint-disable-next-line @typescript-eslint/ban-types
export const SortableContainer = <P extends object>(WrappedComponent: React.FC<P>) => {
  return (props: P & SortableContainerProps) => {
    return (
      <Context.Provider value={{ onSortEnd: props.onSortEnd as any }}>
        <WrappedComponent {...props} />
      </Context.Provider>
    )
  }
}
