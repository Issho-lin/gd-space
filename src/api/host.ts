/*
 * @Author: linqibin
 * @Date: 2023-05-05 11:50:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-12 14:17:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
const { VITE_APP_ENV, VITE_APP_IP, IMAGE_PATH_URL } = import.meta.env

let env = VITE_APP_IP ?? ''
let ws = 'ws'
const target = VITE_APP_IP ?? location.host

if (VITE_APP_ENV !== 'local' && location.protocol === 'https:') {
  ws = 'wss'
}

if (VITE_APP_ENV === 'local' || VITE_APP_ENV === 'prefix') {
  env = '/api'
}

console.log(VITE_APP_ENV, env)

export default {
  env,
  ws,
  target: target.replace(/(http|https)\:\/\//, '') + (VITE_APP_ENV === 'prefix' ? env : ''),
  imagePath: IMAGE_PATH_URL,
}
