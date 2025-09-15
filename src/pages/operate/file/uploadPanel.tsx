/*
 * @Author: liuyue
 * @Date: 2022-07-14 18:03:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:28:34
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { Component } from 'react'
import cx from 'classnames'
import { fileStatusMap, fileOperation, Status, operateMap } from './const'
import { Progress, Tooltip, message } from 'antd'
import UploadProgress from './uploader'
import { Modal, Dragm, Prompt } from '@/components'
// import { Prompt, history } from 'umi'
import throttle from 'lodash/throttle'
import styles from './uploadPanel.module.less'

type S = {
  isUnfold: boolean
  isSuspended: boolean
  isClose: boolean
  fileList: {
    status: string
    file: File
  }[]
  loaded: number[]
  isPrompt: boolean
}

type FP = {
  params?: { fileClassify: number; userIds: string }
  onSuccess?: () => void
  getInstance?: (instance: any) => void
}

type P = FP & {
  inputRef: any
}
class UploadPanel extends Component<P, S> {
  state: S = {
    isUnfold: false,
    isSuspended: false,
    isClose: true,
    fileList: [],
    loaded: [],
    isPrompt: true,
  }
  private panel = React.createRef<HTMLDivElement>()
  private drag: any = null
  get fileTotal() {
    return this.state.fileList.length
  }
  get totalSize() {
    return this.state.fileList.reduce((cur, next) => cur + next.file.size, 0)
  }
  get hasCompletedNum() {
    return this.state.fileList?.filter((item) => item.status === Status.done).length
  }
  get uploadProgress() {
    if (!this.state.loaded.length || !this.totalSize) {
      return 0
    }
    const loadedSize = this.state.loaded.reduce((cur, next) => cur + next, 0)
    return parseInt((loadedSize / this.totalSize).toFixed(2), 10)
  }
  get fileStatus() {
    const { fileList, isSuspended } = this.state
    if (fileList?.filter((item) => item.status === Status.done).length === fileList.length) {
      return 2 //完成
    }
    if (isSuspended) {
      return 1 //暂停
    }
    return 0
  }

  handleSetFile = () => {
    if (this.panel.current) {
      this.panel.current.style.transform = 'unset'
      this.drag?.reset()
    }
    this.setState((prev) => {
      return {
        isUnfold: !prev.isUnfold,
      }
    })
  }

  handleBatchPause = () => {
    this.setState((prev) => {
      return {
        fileList: prev.fileList.map((item) => ({
          ...item,
          status: item.status !== Status.done ? Status.pause : item.status,
        })),
      }
    })
  }

  handleBatchResume = () => {
    this.setState((prev) => {
      const idx = prev.fileList.findIndex((item) => item.status === Status.pause)
      return {
        fileList: prev.fileList.map((item, index) => ({
          ...item,
          status:
            item.status === Status.pause
              ? index === idx
                ? Status.uploading
                : Status.wait
              : item.status,
        })),
      }
    })
  }

  handleBatchCancel = () => {
    this.setState((prev) => {
      return {
        fileList: prev.fileList.map((item) => ({
          ...item,
          status: item.status !== Status.done ? Status.cancel : Status.done,
        })),
      }
    })
  }

  handleSetSuspended = () => {
    this.setState((prev) => {
      if (!prev.isSuspended) {
        // 批量暂停
        this.handleBatchPause()
      } else {
        // 批量恢复
        this.handleBatchResume()
      }
      return {
        isSuspended: !prev.isSuspended,
      }
    })
  }

  handleCancelAndClose = () => {
    // 先暂停
    // this.handleSetSuspended()
    this.onError()
    // 取消并关闭
    Modal.confirm({
      title: '列表有未上传完成的文件，确定要放弃上传吗',
      onOk: () => {
        // 清除已上传的切片
        this.handleBatchCancel()
        // 关闭面板
        this.handleClose()
      },
      onCancel: () => {
        // 恢复
        this.handleSetSuspended()
      },
    })
  }

  handleClose = () => {
    this.setState(
      {
        isClose: true,
        fileList: [],
      },
      // () => {
      //   this.props.inputRef.current.value = ''
      // },
    )
  }

  handleFileOperate = throttle(
    (item: any) => {
      switch (item) {
        case 'unfold':
          this.handleSetFile()
          return
        case 'suspende':
          this.handleSetSuspended()
          return
        case 'start':
          this.handleSetSuspended()
          return
        case 'cancelAndClose':
          this.handleCancelAndClose()
          return
        case 'close':
          this.handleClose()
          return
        default:
          break
      }
    },
    500,
    { trailing: false },
  )

  onChange = (e: any) => {
    const { files } = e.target

    const list = [...files]

    const emptyTasks = list.filter((file: File) => file.size === 0)
    const maxTasks = list.filter((file: File) => file.size > 200 * 1024 * 1024)
    if (emptyTasks.length > 0) {
      const names = emptyTasks.map((file: File) => file.name).join(',')
      message.info(`文件【${names}】内容为空`)
    }
    if (maxTasks.length > 0) {
      const names = maxTasks.map((file: File) => file.name).join(',')
      message.info(`文件【${names}】大小超过200M`)
    }
    if (emptyTasks.length === list.length || maxTasks.length === list.length) {
      return
    }
    this.setState(
      (prev) => {
        const allPaused =
          prev.fileList.length > 0 && prev.fileList.every((item) => item.status === Status.pause)
        const loadingItem = prev.fileList.find((item) => item.status === Status.uploading)
        return {
          isClose: false,
          isSuspended: false,
          fileList: [
            ...prev.fileList,
            ...list
              .filter((file: File) => file.size > 0 && file.size <= 200 * 1024 * 1024)
              .map((file: File, index: number) => ({
                status: allPaused
                  ? Status.pause
                  : !loadingItem && index === 0
                  ? Status.uploading
                  : Status.wait,
                file,
              })),
          ],
        }
      },
      // () => {
      //   this.props.inputRef.current.value = ''
      // },
    )
  }

  onError = () => {
    this.handleBatchPause()
    this.setState({
      isSuspended: true,
    })
  }

  onProgress = (per: number, index: number) => {
    const { fileList } = this.state
    if (!fileList.length) {
      return
    }
    // console.log('上传进度', per, index)
    const size = fileList[index].file.size * per
    if (this.state.loaded[index] !== size) {
      this.setState((prev) => {
        prev.loaded[index] = size
        return {
          loaded: [...prev.loaded],
        }
      })
    }
    const total = fileList.length
    const curItem = fileList[index]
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

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  routerLeaveHook = (_location: Location) => {
    const { fileList } = this.state
    if (!fileList.length) {
      return true
    }
    const task = fileList.every((item) => item.status === Status.done)
    if (task) {
      return true
    }
    // 先暂停
    this.onError()
    Modal.confirm({
      title: '列表有未上传完成的文件，确定离开并放弃上传吗',
      onOk: () => {
        // 取消上传
        this.handleBatchCancel()
        // 关闭并放行
        setTimeout(() => {
          this.setState(
            {
              isPrompt: false,
            },
            () => {
              // history.push(location.pathname)
            },
          )
        }, 500)
      },
      onCancel: () => {
        // 恢复
        this.handleSetSuspended()
      },
    })
    return false
  }

  updateTransform = (ts: string) => {
    if (!this.panel.current || this.state.isUnfold) {
      return
    }
    this.panel.current.style.transform = ts
  }

  componentDidMount() {
    this.props.getInstance?.(this)
  }

  render(): React.ReactNode {
    const { isUnfold, isClose, fileList } = this.state
    const {
      fileStatus,
      fileTotal,
      hasCompletedNum,
      handleFileOperate,
      uploadProgress,
      onProgress,
      onError,
      updateTransform,
    } = this
    const { params, onSuccess } = this.props
    return (
      <>
        {/* <input type="file" id="SliceUploader" ref={inputRef} multiple onChange={onChange} hidden /> */}
        <div
          className={cx(styles.panel, isUnfold ? styles.unfold : '')}
          style={{ display: isClose ? 'none' : 'block' }}
          ref={this.panel}
        >
          <Dragm updateTransform={updateTransform} onRef={(ref) => (this.drag = ref)}>
            <div className={styles.allInfo}>
              <div className={styles.status}>
                <div className={cx(styles.icon, fileStatus === 2 ? styles.completed : '')} />
                {fileStatusMap[fileStatus]},
                {fileStatus !== 2 ? `剩余${fileTotal - hasCompletedNum}项...` : `共${fileTotal}项`}
              </div>
              <div className={styles.operate}>
                {fileOperation[fileStatus].map((item) => {
                  return (
                    <Tooltip
                      placement="top"
                      title={item === 'unfold' ? (isUnfold ? '折叠' : '展开') : operateMap[item]}
                      key={item}
                    >
                      <div
                        className={cx(styles.item, styles[item])}
                        onClick={() => handleFileOperate(item)}
                        key={item}
                      />
                    </Tooltip>
                  )
                })}
              </div>
              {fileStatus !== 2 && (
                <div className={styles.progress}>
                  <Progress
                    percent={uploadProgress}
                    size="small"
                    strokeColor="#F46143"
                    showInfo={false}
                  />
                </div>
              )}
            </div>
          </Dragm>

          <div className={styles.fileDetail}>
            {fileList.map((item, index) => (
              <UploadProgress
                // eslint-disable-next-line react/no-array-index-key
                key={index}
                file={item.file}
                status={item.status}
                params={params}
                show={isUnfold}
                onProgress={(per) => onProgress(per, index)}
                onSuccess={onSuccess}
                onError={onError}
              />
            ))}

            <div className={styles.tip}>没有更多内容了…</div>
          </div>
        </div>
        {/* @ts-ignore */}
        <Prompt when={this.state.isPrompt} message={this.routerLeaveHook} />
      </>
    )
  }
}

export default React.forwardRef((props: FP, ref) => <UploadPanel inputRef={ref} {...props} />)
