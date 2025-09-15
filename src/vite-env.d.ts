/*
 * @Author: linqibin
 * @Date: 2023-05-05 09:54:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-13 17:21:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare type RouteConfig = {
  path: string
  component?: string
  redirect?: string
  children?: RouteConfig
  wrappers?: string[]
}[]

declare type PageType = {
  pageNum: number
  pageSize: number
}

declare type OptionsType<T = any> = {
  value: any
  label: string
  code?: string
  extra?: T
  children?: Option<T>[]
}

declare interface Navigator {
  msSaveBLob?: (data: any, fileName: string) => any
}

declare module 'dragm'

declare interface Document {
  mozFullScreen?: boolean
  webkitIsFullScreen?: boolean
  msFullscreenElement?: any
  webkitCancelFullScreen?: () => void
  mozCancelFullScreen?: () => void
  msExitFullscreen?: () => void
}

declare interface Window {
  // emitter: {
  //   emit: (eventName: string | symbol, data: any) => void
  //   on: (eventName: string | symbol, listener: (...args: any[]) => void) => void
  //   once: (eventName: string | symbol, listener: (...args: any[]) => void) => void
  //   off: (eventName: string | symbol, listener: (...args: any[]) => void) => void
  //   removeAllListeners: (event?: string | symbol) => void
  // }
  emitter: any
  emapEmitter: any
  ezuikitEmitter: any
  easyEmitter: any
  JSPlugin: any
  usingMic: string | boolean
}

declare interface HTMLElement {
  webkitRequestFullScreen?: () => void
  mozRequestFullScreen?: () => void
  msRequestFullscreen?: () => void
}

declare interface Blob {
  name: string
}

// declare module 'ezuikit-js'
declare module 'xgplayer-hls'

declare namespace AMapUI {
  function loadUI(params: string[], cb: (ins: any) => void): void
}
