/*
 * @Author: linqibin
 * @Date: 2022-01-19 16:54:39
 * @LastEditors: linqibin
 * @LastEditTime: 2022-10-20 16:25:36
 * @Description: 拍照功能hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useRef, useState } from 'react'
import { message } from 'antd'

type CameraProps = {
  video: HTMLVideoElement | null
}

export default function useCamera({ video }: CameraProps) {
  const mediaStreamTrack = useRef<MediaStream>()
  const [photo, setPhoto] = useState<string>()
  // 打开摄像头
  const openCamera = useCallback(() => {
    const constraints = {
      video: true,
      audio: true,
    }
    return new Promise((resolve) => {
      setTimeout(() => {
        try {
          if (!video) {
            resolve(false)
            return
          }
          navigator.mediaDevices
            .getUserMedia(constraints)
            .then((mediaStream) => {
              mediaStreamTrack.current = mediaStream
              video.srcObject = mediaStream
              video.play()
              resolve(true)
            })
            .catch((err) => {
              console.warn(err)
              message.info('摄像头开启失败，请检查摄像头是否可用！')
              resolve(false)
            })
        } catch (err) {
          console.log(err)
        }
      }, 100)
    })
  }, [video])

  // 关闭摄像头
  const closeCamera = useCallback(() => {
    if (!mediaStreamTrack.current) {
      return
    }
    mediaStreamTrack.current.getTracks()[1].stop()
    // if (!video) {
    //   return
    // }
    // video.srcObject = null
  }, [])

  // 拍照
  const takePhoto = useCallback(() => {
    if (!video) {
      return
    }
    const canvas = document.createElement('canvas')
    const { clientWidth: width, clientHeight: height } = video
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    ctx?.drawImage(video, 0, 0, width, height)
    const url = canvas.toDataURL('image/png')
    setPhoto(url)
    closeCamera()
    return url
  }, [closeCamera, video])

  // 重拍
  const resetPhoto = useCallback(() => {
    setPhoto(undefined)
  }, [])

  return {
    openCamera,
    photo,
    takePhoto,
    resetPhoto,
    closeCamera,
  }
}
