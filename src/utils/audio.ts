/*
 * @Author: linqibin
 * @Date: 2025-02-20 17:16:52
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-20 17:18:41
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default class Audio {
  static play(src: string) {
    const audio = document.createElement('audio')
    audio.src = src
    audio.play()
  }
}
