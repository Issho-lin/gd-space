/*
 * @Author: linqibin
 * @Date: 2022-07-06 08:49:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:18:00
 * @Description: 文件管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { Title, FuncButton, Button, Table, Form } from '@/components'
import FilterForm from './filter'
import { useResize, useColumn, useApi } from '@/hooks'
import dayjs from 'dayjs'
import { fileListColumns, decrypta } from './const'
import AccessSet from './accessSet'
import UploadPanel from './uploadPanel'
// import { downloadFileAsBuffer } from '@/utils/file'
// import { Base64 } from 'js-base64'
import { message } from 'antd'
import { dispatchDownload } from '@/utils/file'
import Main from '@/layouts/main'
// import Cache from '@/utils/cache'

const { APP_ENV } = process.env

const FileManage: React.FC = () => {
  const { useFetchConstantsApi } = useApi('Common')
  const { fetchConstants, constants } = useFetchConstantsApi()

  useEffect(() => {
    fetchConstants({ constantsType: 'file_mgr.file_classify' })
  }, [fetchConstants])

  const fileTypeOptions = useMemo(() => {
    return constants.map((item) => {
      return {
        label: item.name,
        value: item.code,
      }
    })
  }, [constants])

  const [size] = useResize()

  const uploader = useRef<any>(null)

  const {
    useFileManageApi,
    useDeleteFileApi,
    useQueryAuthByFileApi,
    useUpdateFileAuthApi,
    // useDownloadFileApi,
    useSaveDownloadRecordApi,
  } = useApi('FileManage')
  const { fetchFileRecord, total, fileRecord } = useFileManageApi()
  const { deleteFile } = useDeleteFileApi()
  const { queryAuthByFile, setFileAuthUser, fileAuthUser } = useQueryAuthByFileApi()
  const { handleUpdateFileAuth } = useUpdateFileAuthApi()
  // const { downloadFile } = useDownloadFileApi()
  const { dispatchSaveDownloadRecord } = useSaveDownloadRecordApi()

  const [filterForm] = Form.useForm()

  const [accessOpen, setAccessOpen] = useState(false)
  const [fileParams, setFileParams] = useState<{ fileClassify: number; userIds: string }>()
  const [isEditAccess, setIsEditAceess] = useState(false)
  const [defaultAccess, setDefaltAccess] = useState({
    fileClassify: '',
    userIds: [],
  })
  const [editFileId, setEditFileId] = useState(undefined)

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(() => {
    const _filters = filterForm.getFieldsValue()
    const { time, fileClassify } = _filters
    const [startTime, endTime] = time?.map((item: any) => dayjs(item).format('YYYY/MM/DD')) || []
    return {
      ..._filters,
      startTime,
      endTime,
      time: undefined,
      fileClassify: fileClassify?.value || undefined,
    }
  }, {})

  const [order, setOrder] = useState({})

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [selectedRows, setSelectedRows] = useState<any[]>([])

  const fetchList = useCallback(() => {
    fetchFileRecord({
      ...page,
      ...filters,
      ...order,
    })
  }, [fetchFileRecord, filters, order, page])

  const handelOverView = useCallback((record) => {
    const { fileUrl, fileId } = record
    if (!fileUrl) {
      message.info('文件不存在')
      return
    }
    const url = decrypta(fileUrl)

    // const token = Cache.get('access_token')

    // console.log(token, 'token')

    //let baseURL = 'http://10.245.1.42:9081/fileView'
    let baseURL = 'http://10.245.1.42:8012'

    if (APP_ENV === 'test') {
      //baseURL = 'http://10.245.1.52:9081/fileView'
      baseURL = 'http://10.245.1.52:8012'
    }
    if (APP_ENV === 'prod') {
      baseURL = 'https://jwzl.gemdale-ly.com/preview'
    }

    console.log(url)

    // const base64 = Base64.encode(url)

    //window.open(baseURL + '/onlinePreview?url=' + encodeURIComponent(base64) + '?token=' + token)
    // window.open(baseURL + '/onlinePreview?url=' + encodeURIComponent(base64))
    window.open(`${location.origin}/filePreview?id=${fileId}&host=${baseURL}&url=${fileUrl}`)
  }, [])

  useEffect(() => {
    setDefaltAccess((p) => ({ ...p, userIds: fileAuthUser || [] }))
  }, [fileAuthUser])

  const handleTableAction = useCallback(
    (action: string, record: any) => {
      switch (action) {
        case 'overview':
          // getDownloadInfo({ fileId: record.fileId })
          handelOverView(record)
          break
        case 'delete':
          deleteFile({ fileId: record.fileId }, () => {
            updateFilters()
          })
          break
        case 'edit':
          setIsEditAceess(true)
          queryAuthByFile({ fileId: record.fileId })
          setDefaltAccess((p) => ({ ...p, fileClassify: record.fileClassify }))
          setEditFileId(record.fileId)
          setAccessOpen(true)
          break

        default:
          break
      }
    },
    [deleteFile, handelOverView, queryAuthByFile],
  )

  const [columns] = useColumn({
    _columns: fileListColumns,
    actions: ['overview', 'delete', 'edit'],
    onClick: handleTableAction,
    width: 150,
    fixed: 'right',
  })

  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  //上传权限设置
  const openAccessSet = useCallback(() => {
    setAccessOpen(true)
  }, [])

  const onAccessCancel = useCallback(() => {
    setAccessOpen(false)
    setDefaltAccess({ fileClassify: '', userIds: [] })
    setEditFileId(undefined)
    setFileAuthUser([])
    setIsEditAceess(false)
  }, [setFileAuthUser])

  const editFileAccessOk = useCallback(
    (values) => {
      if (editFileId) {
        handleUpdateFileAuth(
          {
            fileId: editFileId,
            userIds: values.userIds,
            fileClassify: values.fileClassify,
          },
          () => {
            updateFilters()
          },
        )
      }
    },
    [editFileId, handleUpdateFileAuth],
  )

  const onAccessOk = useCallback(
    (values) => {
      console.log(values)
      if (isEditAccess) {
        editFileAccessOk(values)
        return
      }
      setFileParams(values)
      console.log(uploader.current)
      if (!uploader.current) {
        return
      }
      uploader.current.onChange?.({
        target: {
          files: values.fileList,
        },
      })
      // uploader.current?.click()
    },
    [editFileAccessOk, isEditAccess],
  )

  const handleDownloadFile = useCallback(() => {
    if (selectedRows.length > 0) {
      selectedRows.forEach((item, index) => {
        setTimeout(async () => {
          // downloadFile({
          //   fileId: item.fileId,
          // })
          await dispatchSaveDownloadRecord({
            fileId: item.fileId,
            fileName: item.fileName,
          })
          const url = decrypta(item.fileUrl)
          dispatchDownload(url, item.fileName)
        }, index * 1000)
      })
    }
  }, [dispatchSaveDownloadRecord, selectedRows])

  const onUploadSuccess = useCallback(() => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  return (
    <Main>
      <Title screenAdaptation={size <= 1250}>
        <FilterForm form={filterForm} fileTypeOptions={fileTypeOptions} />
        <FuncButton
          showCount={3}
          code={['upload', 'download']}
          render={{
            upload: (
              <Button type="primary" icon="upload" onClick={openAccessSet}>
                上传
              </Button>
            ),
            download: (
              <Button
                type="primary"
                icon="download"
                onClick={handleDownloadFile}
                disabled={selectedKeys.length === 0}
              >
                下载
              </Button>
            ),
          }}
        >
          <Button type="primary" icon="search" onClick={handleSearch}>
            查询
          </Button>
        </FuncButton>
      </Title>
      <Table
        columns={columns}
        dataSource={fileRecord}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        rowKey={(record: any) => record.fileId}
        onSelect={(keys, rows) => {
          setSelectedKeys(keys)
          setSelectedRows(rows)
        }}
        selectedRowKeys={selectedKeys}
        onSorterChange={(sorter: any) => {
          if (!sorter.order) {
            setOrder({})
            return
          }
          setOrder({
            order: sorter.field,
            sort: sorter.order === 'ascend' ? 'asc' : 'desc',
          })
        }}
      />

      <AccessSet
        accessOpen={accessOpen}
        onAccessCancel={onAccessCancel}
        onAccessOk={onAccessOk}
        defaultAccess={defaultAccess}
        fileTypeOptions={fileTypeOptions}
        isEdit={isEditAccess}
      />

      <UploadPanel
        getInstance={(e) => (uploader.current = e)}
        params={fileParams}
        onSuccess={onUploadSuccess}
      />
    </Main>
  )
}
export default FileManage
