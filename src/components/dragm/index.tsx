/*
 * @Author: linqibin
 * @Date: 2022-06-01 10:38:23
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-01 10:08:29
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import PropTypes from 'prop-types'

export default class DragM extends React.Component<{
  updateTransform: (transformStr: string, tx: number, ty: number, tdom: HTMLElement | null) => void
  onRef?: (ref: any) => void
  children?: React.ReactNode
}> {
  static propTypes = {
    children: PropTypes.element.isRequired,
  }
  static defaultProps = {
    //默认是移动children dom,覆盖该方法，可以把tranform行为同步给外部
    updateTransform: (transformStr: string, tx: number, ty: number, tdom: HTMLElement) => {
      tdom.style.transform = transformStr
    },
  }
  tdom: HTMLElement | null = null
  position = {
    startX: 0,
    startY: 0,
    dx: 0,
    dy: 0,
    tx: 0,
    ty: 0,
  }
  start = (event: MouseEvent) => {
    if (event.button !== 0) {
      //只允许左键
      return
    }
    document.addEventListener('mousemove', this.docMove)
    this.position.startX = event.pageX - this.position.dx
    this.position.startY = event.pageY - this.position.dy
  }
  reset = () => {
    this.position = {
      startX: 0,
      startY: 0,
      dx: 0,
      dy: 0,
      tx: 0,
      ty: 0,
    }
  }
  docMove = (event: MouseEvent) => {
    let { pageY } = event
    if (event.pageY < 25) {
      pageY = 25
    } else if (event.pageY > innerHeight - 20) {
      pageY = innerHeight - 20
    }
    const tx = event.pageX - this.position.startX
    const ty = pageY - this.position.startY
    // console.log('pageY', event.pageY)
    const transformStr = `translate(${tx}px,${ty}px)`
    this.props.updateTransform(transformStr, tx, ty, this.tdom)
    this.position.dx = tx
    this.position.dy = ty
  }
  docMouseUp = () => {
    document.removeEventListener('mousemove', this.docMove)
  }
  componentDidMount() {
    this.tdom?.addEventListener('mousedown', this.start)
    //移除对mousemove事件的监听
    document.addEventListener('mouseup', this.docMouseUp)

    this.props.onRef?.(this)
  }
  componentWillUnmount() {
    this.tdom?.removeEventListener('mousedown', this.start)
    document.removeEventListener('mouseup', this.docMouseUp)
    document.removeEventListener('mousemove', this.docMove)
  }
  render() {
    const { children } = this.props
    // @ts-ignore
    const newStyle = { ...children.props.style, cursor: 'move', userSelect: 'none' }
    // @ts-ignore
    return React.cloneElement(React.Children.only(children), {
      ref: (tdom: HTMLElement) => {
        return (this.tdom = tdom)
      },
      style: newStyle,
    })
  }
}
