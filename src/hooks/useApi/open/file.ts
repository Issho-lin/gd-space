/*
 * @Author: linqibin
 * @Date: 2022-07-07 09:02:47
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-26 09:00:35
 * @Description: 文档管理api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { FileManage } from '@/api/open'
import { useCallback, useState } from 'react'
// import { downloadExcel } from '@/utils/file'
import { message } from 'antd'
// import streamSaver from 'streamsaver'
// import { WritableStream } from 'web-streams-polyfill/ponyfill'

export function useFileManageApi() {
  const [total, setTotal] = useState(0)
  const [fileRecord, setFileRecord] = useState<FileManage.FileRecordType[]>([])
  const fetchFileRecord = useCallback(async (params: FileManage.FetchFileRecordParams) => {
    try {
      const res = await FileManage.fetchFileRecordApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setFileRecord(data.data)
      }
    } catch (err) {}
  }, [])
  return {
    fetchFileRecord,
    total,
    fileRecord,
  }
}

//文件编辑权限
export function useUpdateFileAuthApi() {
  const handleUpdateFileAuth = useCallback(
    async (params: FileManage.FileAuthParams, sucess: () => void) => {
      try {
        const res = await FileManage.updateFileAuthApi(params)
        if (res.code === 200) {
          sucess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    handleUpdateFileAuth,
  }
}

// 根据文件查询权限
export function useQueryAuthByFileApi() {
  const [fileAuthUser, setFileAuthUser] = useState<any>([])
  const queryAuthByFile = useCallback(
    async (params: { fileId: number }) => {
      try {
        const res: any = await FileManage.queryAuthByFileApi(params)
        const { code, data } = res
        if (code === 200) {
          if (data && data.length !== 0) {
            data.forEach((item: any) => {
              fileAuthUser.push(item.visibleUserId)
            })

            setFileAuthUser([...fileAuthUser])
          } else {
            setFileAuthUser([])
          }
          setFileAuthUser(data?.[0].visibleUserId ? data?.[0].visibleUserId.join(',') : [])
        }
      } catch (err) {}
    },
    [fileAuthUser],
  )
  return {
    queryAuthByFile,
    fileAuthUser,
    setFileAuthUser,
  }
}

// 文档下载
// export function useDownloadFileApi() {
//   const downloadFile = useCallback(async (params: { fileId: number }) => {
//     try {
//       console.time()
//       const res: any = await FileManage.downloadFileApi(params)
//       console.log(res)
//       console.timeEnd()
//       if (res) {
//         if (navigator.userAgent.includes('Firefox')) {
//           downloadExcel(res)
//           return
//         }
//         console.log()
//         const { fileName, stream, fileSize } = res
//         if (!window.WritableStream) {
//           streamSaver.WritableStream = WritableStream
//           window.WritableStream = WritableStream
//           streamSaver.TransformStream = TransformStream
//           window.TransformStream = TransformStream
//         }
//         const fileStream = streamSaver.createWriteStream(fileName, { size: fileSize })
//         console.log('fileStream', fileStream)
//         if (window.WritableStream && stream.pipeTo) {
//           return stream.pipeTo(fileStream)
//         }
//         const writer = fileStream.getWriter()
//         const reader = stream.getReader()
//         const pump = () =>
//           reader
//             .read()
//             .then((rst: { value: any }) =>
//               res.done ? writer.close() : writer.write(rst.value).then(pump),
//             )

//         pump()
//       }
//     } catch (err) {}
//   }, [])
//   return {
//     downloadFile,
//   }
// }

// 文档删除
export function useDeleteFileApi() {
  const deleteFile = useCallback(async (params: { fileId: number }, sucess: () => void) => {
    try {
      const res = await FileManage.deleteFileApi(params)
      if (res.code === 200) {
        sucess?.()
        message.success(res.message)
        return
      }
      message.info(res.message)
    } catch (err) {}
  }, [])
  return {
    deleteFile,
  }
}
// 校验已上传的切片
export function useVerifyUploadApi() {
  const verifyUpload = useCallback(async (params: { md5: string }) => {
    try {
      const res = await FileManage.getUploadedChunksApi(params)
      console.log(res)
      return res
    } catch (err) {}
  }, [])
  return {
    verifyUpload,
  }
}
// 取消上传删除已存在切片
export function useCancelUploadApi() {
  const dispatchCancelUpload = useCallback(
    async (params: { md5: string }, onSuccess?: () => void) => {
      try {
        const res = await FileManage.cancelUploadedChunksApi(params)
        console.log(res)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchCancelUpload,
  }
}

// 记录下载次数
export function useSaveDownloadRecordApi() {
  const dispatchSaveDownloadRecord = useCallback(
    async (params: FileManage.SaveDownloadRecordParams, onSuccess?: () => void) => {
      try {
        const res = await FileManage.saveFileDownloadRecordApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchSaveDownloadRecord,
  }
}

// 获取下载记录
export function useGetDownloadInfoApi() {
  const [downloadCount, setDownloadCount] = useState(0)
  const [downloadUsers, setDownloadUsers] = useState<string[]>([])
  const getDownloadInfo = useCallback(async (params: { fileId: number }) => {
    try {
      const res = await FileManage.getDownloadInfoApi(params)
      const { code, data } = res
      if (code === 200) {
        setDownloadCount(data.count)
        setDownloadUsers(data.userNames)
      }
    } catch (err) {}
  }, [])
  return {
    downloadCount,
    downloadUsers,
    getDownloadInfo,
  }
}
