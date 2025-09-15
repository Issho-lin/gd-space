/*
 * @Author: linqibin
 * @Date: 2022-07-04 16:38:42
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-05 14:07:28
 * @Description: requestIdleCallback
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
class RequestIdle {
  deadlineTime = 0
  callback: ((params: any) => void) | null = null
  channel: MessageChannel | null = null
  port1: MessagePort | null = null
  port2: MessagePort | null = null
  isWaitingAvailableFrame = true

  constructor() {
    this.channel = new MessageChannel()
    this.port1 = this.channel.port1
    this.port2 = this.channel.port2
    this.port2.onmessage = () => {
      const timeRemaining = () => this.deadlineTime - performance.now()
      const _timeRemain = timeRemaining()
      if (_timeRemain > 0 && this.callback && this.isWaitingAvailableFrame) {
        const deadline = {
          timeRemaining,
          didTimeout: _timeRemain < 0,
        }
        this.callback(deadline)
        this.isWaitingAvailableFrame = false
      } else if (this.isWaitingAvailableFrame) {
        if (this.callback) this._requestIdleCallback(this.callback)
      }
    }
  }

  _requestIdleCallback = (cb: { (params: any): void; (params: any): void }) => {
    const SECONDE_DURATION = 1000
    const FRAME_DURATION = SECONDE_DURATION / 60
    this.callback = cb
    this.isWaitingAvailableFrame = true
    if (!document.hidden) {
      requestAnimationFrame((rafTime) => {
        this.deadlineTime = rafTime + FRAME_DURATION
        this.port1?.postMessage(null)
      })
    } else {
      this.deadlineTime = performance.now() + SECONDE_DURATION
      this.port1?.postMessage(null)
    }
  }
}

const { _requestIdleCallback } = new RequestIdle()

const requestIdleCallback = window.requestIdleCallback || _requestIdleCallback

export default requestIdleCallback
