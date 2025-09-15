/*
 * @Author: linqibin
 * @Date: 2024-01-19 16:43:35
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-20 15:11:39
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export class EventEmitter {
  private queue = {}

  emit(key: string, data: any) {
    // this.queue[key]?.(data)
    if (this.queue[key]) {
      this.queue[key].forEach((cb) => {
        cb?.(data)
      })
    }
  }
  on(key: string, cb: (data: any) => void) {
    if (!this.queue[key]) {
      this.queue[key] = []
    }
    this.queue[key].push(cb)
  }
  clear(key: string) {
    delete this.queue[key]
  }
}
