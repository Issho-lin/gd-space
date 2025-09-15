/* eslint-disable @typescript-eslint/no-loop-func */
/*
 * @Author: linqibin
 * @Date: 2022-07-04 10:21:24
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-19 11:09:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import { Upload, Button, Progress } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
import SparkMD5 from 'spark-md5'
import requestIdleCallback from '@/utils/ric'
import { request } from '@/utils/xhr'

const Status = {
  wait: 'wait',
  pause: 'pause',
  uploading: 'uploading',
  error: 'error',
  done: 'done',
}

type ChunkType = {
  index: number
  fileHash: string
  progress: number
  chunk: Blob
  hash: string
  size: number
}

type S = {
  hashProgress: number
  chunks: ChunkType[]
  status: string
  fileSize: number
  fileName: string
  startTime: number
}

type P = {
  file: File
  status: string
  onProgress?: (percent: number) => void
}

const SIZE = 2 * 1024 * 1024

class UploadProgress extends React.Component<P, S> {
  private file: File | null = null
  private hash: string = ''
  private requestList: XMLHttpRequest[] = []

  constructor(props: P) {
    super(props)
    this.state = {
      hashProgress: 0,
      chunks: [],
      status: Status.wait,
      fileSize: props.file.size,
      fileName: props.file.name,
      startTime: 0,
    }
    this.file = props.file
  }
  componentDidMount() {
    if (this.props.status === Status.uploading) {
      this.handleUpload()
    }
  }
  componentDidUpdate(prevProps: { status: string }) {
    if (prevProps.status === this.props.status) {
      return
    }
    switch (this.props.status) {
      case Status.uploading:
        if (prevProps.status === Status.pause) {
          this.handleResume()
          return
        }
        this.handleUpload()
        break
      case Status.pause:
        console.log('暂停')
        this.handlePause()
        break
      default:
        break
    }
  }

  // 校验文件是否存在
  verify = async (filename: string, hash: string) => {
    const ret = (await request({
      url: 'http://localhost:3000/verify',
      data: JSON.stringify({
        filename,
        hash,
      }),
      headers: {
        'content-type': 'application/json',
      },
    })) as any
    return JSON.parse(ret.data)
  }
  // 合并切片
  mergeRequest = () => {
    if (!this.file) {
      return
    }
    request({
      url: 'http://localhost:3000/merge',
      data: JSON.stringify({
        filename: this.file.name,
        size: SIZE,
        fileHash: this.hash,
      }),
    })
  }
  // 生成文件切片
  createFileChunk = (file: File, size = SIZE) => {
    const chunkList = []
    let cur = 0
    while (cur < file.size) {
      chunkList.push(file.slice(cur, cur + size))
      cur += size
    }
    console.log(chunkList)
    return chunkList
  }
  // 计算hash-全量
  calculateHash = (chunks: Blob[]): Promise<string> => {
    return new Promise((resolve) => {
      const spark = new SparkMD5.ArrayBuffer()
      let count = 0
      // 根据文件内容追加计算
      const appendToSpark = (file: File) => {
        return new Promise((_resolve) => {
          const reader = new FileReader()
          reader.readAsArrayBuffer(file)
          reader.onload = ({ target }) => {
            spark.append(target?.result as ArrayBuffer)
            _resolve('')
          }
        })
      }
      const workLoop = async (deadline: { timeRemaining: () => number }) => {
        // 有任务，且当前帧还未结束
        while (count < chunks.length && deadline.timeRemaining() > 1) {
          await appendToSpark(chunks[count] as File)
          count++
          // 没有了，计算完毕
          if (count < chunks.length) {
            // 计算中
            this.setState({
              hashProgress: Number(((100 * count) / chunks.length).toFixed(2)),
            })
          } else {
            this.setState({
              hashProgress: 100,
            })
            resolve(spark.end())
          }
        }
        requestIdleCallback(workLoop)
      }
      requestIdleCallback(workLoop)
    })
  }
  // 抽样hash
  calculateHashSample = (file: File) => {
    return new Promise((resolve) => {
      const spark = new SparkMD5.ArrayBuffer()
      const reader = new FileReader()
      // 文件大小
      const { size } = file
      const offset = 2 * 1024 * 1024
      const chunks = [file.slice(0, offset)]
      // 前面100K
      let cur = offset
      while (cur < size) {
        // 最后一块全部加进来
        if (cur + offset >= size) {
          chunks.push(file.slice(cur, cur + offset))
        } else {
          // 中间的前中后去两个字节
          const mid = cur + offset / 2
          const end = cur + offset
          chunks.push(file.slice(cur, cur + 2))
          chunks.push(file.slice(mid, mid + 2))
          chunks.push(file.slice(end - 2, end))
        }
        // 取前两个字节
        cur += offset
      }
      // 拼接
      reader.readAsArrayBuffer(new Blob(chunks))
      reader.onload = ({ target }) => {
        spark.append(target?.result as ArrayBuffer)
        resolve(spark.end())
      }
    })
  }
  // 上传切片
  uploadChunks = async (uploadedList: string[]) => {
    // 过滤掉已存在的
    const list = this.state.chunks
      .filter((chunk) => !uploadedList.includes(chunk.hash))
      .map(({ chunk, hash, index }) => {
        const form = new FormData()
        form.append('chunk', chunk)
        form.append('hash', hash)
        form.append('fileHash', this.hash)
        if (this.file) {
          form.append('filename', this.file.name)
        }
        return { form, index, status: Status.wait }
      })
    try {
      this.setState({
        startTime: new Date().getTime(),
      })
      // 并发请求
      await this.requestControl(list)
      if (uploadedList.length + list.length === this.state.chunks.length) {
        // 上传和已经存在之和 等于全部的再合并
        console.log('合并....')
        await this.mergeRequest()
      }
    } catch (err) {}
  }
  // 监听上传进度
  createProgresshandler(index: number) {
    return (e: { loaded: number; total: number }) => {
      const percent = parseInt(String((e.loaded / e.total) * 100), 10)
      this.setState((prev) => {
        prev.chunks[index].progress = percent
        return {
          chunks: [...prev.chunks],
        }
      })
    }
  }
  // 异步并发控制
  requestControl = (urls: any[], max = 4) => {
    return new Promise((resolve, reject) => {
      // 总请求数
      const len = urls.length
      let counter = 0
      let _max = max
      const retryArr: any[] = []
      const start = () => {
        // 有请求，有通道
        while (counter < len && _max > 0) {
          // 占用通道
          _max--
          // 等待或者error
          const i = urls.findIndex((v) => v.status === Status.wait || v.status === Status.error)
          if (i === -1) {
            continue
          }
          urls[i].status = Status.uploading
          // 当前请求应该提交的表单数据
          const form = urls[i].form
          const index = urls[i].index
          if (typeof retryArr[index] === 'number') {
            console.log(index, '开始重试')
          }
          request({
            url: 'http://localhost:3000/upload',
            data: form,
            onprogress: this.createProgresshandler(index),
            requestList: this.requestList,
          })
            .then(() => {
              urls[i].status = Status.done
              // 释放通道
              _max++
              urls[counter].done = true
              counter++
              if (counter === len) {
                resolve('')
              } else {
                start()
              }
            })
            .catch((err) => {
              console.log('===========', err)
              // 初始值
              urls[i].status = Status.error
              if (typeof retryArr[index] !== 'number') {
                retryArr[index] = 0
              }
              // 次数累加
              retryArr[index]++
              // 一个请求报错3次的
              if (retryArr[index] >= 2) {
                return reject(new Error('abort')) // 考虑abort所有别的
              }
              // 3次报错以内的 重启
              this.setState((prev) => {
                prev.chunks[index].progress = -1 // 报错的进度条
                return {
                  chunks: [...prev.chunks],
                }
              })
              _max++ // 释放当前占用的通道，但是counter不累加
              start()
            })
        }
      }
      start()
    })
  }

  // 开始上传
  handleUpload = async () => {
    const { file } = this
    if (!file) {
      return
    }
    this.setState({
      status: Status.uploading,
    })
    // 生成切片
    const chunks = this.createFileChunk(file)
    // 计算hash
    this.hash = await this.calculateHash(chunks)
    // 判断文件是否存在，如果不存在，获取已经上传的切片
    const { uploaded, uploadedList } = await this.verify(file.name, this.hash)
    this.setState({
      chunks: chunks.map((chunk, index) => {
        const hash = `${this.hash}-${index}`
        console.log(hash, uploadedList)
        return {
          chunk,
          index,
          hash,
          size: chunk.size,
          fileHash: this.hash,
          progress: uploaded ? 100 : 0,
        }
      }),
    })
    if (uploaded) {
      console.log('秒传成功')
      return
    }
    this.uploadChunks(uploadedList)
  }

  // 暂停上传
  handlePause = () => {
    this.setState({
      status: Status.pause,
    })
    this.requestList.forEach((xhr) => xhr.abort())
    this.requestList = []
  }

  // 恢复上传
  handleResume = async () => {
    this.setState({
      status: Status.uploading,
    })
    if (!this.file) {
      return
    }
    const { uploadedList } = await this.verify(this.file.name, this.hash)
    this.setState((prev) => {
      return {
        chunks: prev.chunks.map((chunk) => ({
          ...chunk,
          progress: uploadedList.includes(chunk.hash) ? 100 : 0,
        })),
      }
    })
    this.uploadChunks(uploadedList)
  }

  // 文件大小单位格式化
  sizeFormat = (num: number) => {
    if (num > 1024 * 1024 * 1024) {
      return (num / (1024 * 1024 * 1024)).toFixed(2) + 'GB'
    }
    if (num > 1024 * 1024) {
      return (num / (1024 * 1024)).toFixed(2) + 'MB'
    }
    if (num > 1024) {
      return (num / 1024).toFixed(2) + 'KB'
    }
    return num + 'B'
  }

  get loaded() {
    if (!this.file || !this.state.chunks.length) {
      return 0
    }
    return (
      this.state.chunks
        .map((item) => item.progress * item.size)
        // 已经存在的切片大小
        .concat([])
        .reduce((acc, cur) => acc + cur)
    )
  }

  get uploadProgress() {
    if (!this.loaded || !this.file) {
      return 0
    }
    const percent = parseInt((this.loaded / this.file.size).toFixed(2), 10)
    this.props.onProgress?.(percent)
    return percent
  }

  get duration() {
    if (this.state.startTime === 0) {
      return 0
    }
    return (new Date().getTime() - this.state.startTime) / 1000
  }

  render() {
    return (
      <div>
        <div>
          {this.state.fileName}&nbsp;&nbsp;
          {!!this.duration && (
            <>{this.sizeFormat(this.loaded / 100 / this.duration)}/s&nbsp;&nbsp;</>
          )}
          {this.sizeFormat(this.loaded / 100)}/{this.sizeFormat(this.state.fileSize)}
        </div>
        <div style={{ width: 800 }}>
          <Progress percent={this.uploadProgress} />
        </div>
      </div>
    )
  }
}

type SS = {
  fileList: {
    status: string
    file: File
  }[]
}

class SliceUploader extends React.Component<unknown, SS> {
  public state: SS = {
    fileList: [],
  }
  beforeUpload = (file: File) => {
    console.log(file)
    this.setState((prev) => {
      const loadingItem = prev.fileList.find((item) => item.status === Status.uploading)
      console.log(loadingItem)
      return {
        fileList: [
          ...prev.fileList,
          {
            status: !loadingItem ? Status.uploading : Status.wait,
            file,
          },
        ],
      }
    })
  }

  onProgress = (per: number, index: number) => {
    console.log('上传进度', per, index)
    const total = this.state.fileList.length
    const curItem = this.state.fileList[index]
    if (per === 100 && curItem.status === Status.uploading) {
      this.setState((prev) => {
        prev.fileList[index].status = Status.done
        if (index < total - 1) {
          prev.fileList[index + 1].status = Status.uploading
        }
        return {
          fileList: [...prev.fileList],
        }
      })
    }
  }

  handlePause = () => {
    console.log('全部暂停')
    this.setState((prev) => {
      return {
        fileList: prev.fileList.map((item) => ({
          ...item,
          status: item.status === Status.uploading ? Status.pause : item.status,
        })),
      }
    })
  }

  handleResume = () => {
    this.setState((prev) => {
      return {
        fileList: prev.fileList.map((item) => ({
          ...item,
          status: item.status === Status.pause ? Status.uploading : item.status,
        })),
      }
    })
  }

  render(): React.ReactNode {
    return (
      <div>
        <div style={{ display: 'flex' }}>
          <Upload
            beforeUpload={this.beforeUpload}
            // customRequest={this.handleUpload}
            itemRender={() => null}
            multiple
          >
            <Button icon={<UploadOutlined />}>选择文件</Button>
          </Upload>
          <Button onClick={this.handlePause}>暂停</Button>
          <Button onClick={this.handleResume}>恢复上传</Button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {this.state.fileList.map((item, index) => (
            <UploadProgress
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              file={item.file}
              status={item.status}
              onProgress={(per) => this.onProgress(per, index)}
            />
          ))}
        </div>
      </div>
    )
  }
}

export default SliceUploader
