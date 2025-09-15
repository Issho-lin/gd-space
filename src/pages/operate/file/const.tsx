/*
 * @Author: liuyue
 * @Date: 2022-04-28 16:49:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:17:24
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { TdWithCopy } from '@/components'
import { requireImage } from '@/utils/tool'
import CryptoJS from 'crypto-js'

export const fileOtherIcon = requireImage('@/assets/img/uploadPanel/other.png')
export const fileIconMap = [
  {
    icon: requireImage('@/assets/img/uploadPanel/word.png'),
    key: ['doc', 'docx'],
  },
  {
    icon: requireImage('@/assets/img/uploadPanel/ppt.png'),
    key: ['ppt', 'pptx'],
  },
  {
    icon: requireImage('@/assets/img/uploadPanel/pdf.png'),
    key: ['pdf'],
  },
  {
    icon: requireImage('@/assets/img/uploadPanel/excel.png'),
    key: ['xls', 'xlsx'],
  },
  {
    icon: requireImage('@/assets/img/uploadPanel/img.png'),
    key: ['jpg', 'jpeg', 'png', 'gif'],
  },
  {
    icon: requireImage('@/assets/img/uploadPanel/video.png'),
    key: ['mp3', 'mp4', 'flv'],
  },
  {
    icon: requireImage('@/assets/img/uploadPanel/zip.png'),
    key: ['rar', 'zip', 'arj', 'z', 'lzh', 'jar', '7z', 'tar.gz'],
  },
]

export const fileListColumns = [
  {
    key: 'fileName',
    title: '文件名称',
    ellipsis: true,
    render: (text: any) => {
      const suffix =
        text?.split('.').length > 0 ? text?.split('.')[text?.split('.').length - 1] : ''
      const fileIcon =
        fileIconMap.filter((items) => items.key.includes(suffix)).length > 0
          ? fileIconMap.filter((items) => items.key.includes(suffix))[0].icon
          : fileOtherIcon

      return (
        <div className="text-over-ellipsis">
          <div
            className={fileIcon}
            style={{
              backgroundImage: `url(${fileIcon})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'contain',
              width: '19px',
              height: '23px',
              display: 'inline-block',
              verticalAlign: 'middle',
              marginRight: '6px',
            }}
          />
          <TdWithCopy padding={25}>{text || '--'}</TdWithCopy>
        </div>
      )
    },
  },
  {
    key: 'createUserName',
    title: '上传人',
    ellipsis: true,
  },
  {
    key: 'createTime',
    title: '上传时间',
    ellipsis: true,
    sorter: true,
  },
  {
    key: 'fileClassifyName',
    title: '文件类型',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
  },
  {
    key: 'fileSizeContent',
    title: '文件大小',
  },
  {
    key: 'updateTime',
    title: '修改时间',
    ellipsis: true,
  },
]

export const _columns = [
  {
    key: 'employeeCode',
    title: '工号',
    ellipsis: true,
    width: 100,
  },
  {
    key: 'employeeName',
    title: '人员姓名',
    ellipsis: true,
    width: 80,
  },
  {
    key: 'employeeJob',
    title: '职位',
    ellipsis: true,
    width: 80,
  },
  {
    key: 'mobile',
    title: '手机号码',
    ellipsis: true,
    render: (text: string) => {
      return text || '--'
    },
    width: 90,
  },
]

export const fileStatusMap = {
  0: '正在上传',
  1: '已暂停',
  2: '已完成',
}

export const Status = {
  wait: 'wait',
  pause: 'pause',
  uploading: 'uploading',
  error: 'error',
  done: 'done',
  cancel: 'cancel',
}

export const fileItemStatusMap = {
  wait: '等待上传',
  pause: '已暂停',
  done: '已完成',
  uploading: '准备上传',
  cancel: '取消上传',
  // prepare: '准备上传'
}

export const fileOperation = {
  0: ['suspende', 'unfold', 'cancelAndClose'],
  1: ['start', 'unfold', 'cancelAndClose'],
  2: ['unfold', 'close'],
}

export const operateMap = {
  suspende: '暂停上传',
  start: '恢复上传',
  cancelAndClose: '关闭',
  unfold: '折叠打开',
  close: '关闭',
}

export const fileList = [
  {
    name: '金地宣传片长版word',
    suffix: 'doc',
    loaded: 198,
    fileSize: 600,
    speed: 12.26,
    status: 1,
  },
  {
    name: '金地宣传片pdf',
    suffix: 'pdf',
    loaded: 250,
    fileSize: 500,
    speed: 12.26,
    status: 3,
  },
  {
    name: '金地宣传片图片',
    suffix: 'jpg',
    speed: 12.26,
    loaded: 800,
    fileSize: 800,
    status: 2,
  },
  {
    name: '金地宣传片视频',
    suffix: 'mp4',
    speed: 12.26,
    loaded: 100,
    fileSize: 800,
    status: 0,
  },
]
const key = CryptoJS.enc.Utf8.parse('5w4aTLOyxSskC0Ez')

export function decrypta(content: string) {
  const bytes = CryptoJS.AES.decrypt(content.toString(), key, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7,
  })
  const decryptResult = bytes.toString(CryptoJS.enc.Utf8)
  return decryptResult
}
