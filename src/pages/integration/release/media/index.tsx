/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:42:06
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:16:46
 * @Description: 集成系统-信息发布-媒体库
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, FuncButton, NewTitle, Select, Table } from '@/components'
import { useColumn, useTable } from '@/hooks'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import { Input } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import type { NodeType } from './tree'
import ClassifyTree from './tree'
import AddForm from './add'
import { _columns, VideoType, AudioType } from './const'
import { useApi } from '@/hooks'
import VideoPlayer from './video'
import AudioPlayer from './audio'
import type { MediaListType } from '@/api/integration/release'

const ReleaseMedia: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    Release: { useMediaInfoApi },
  } = useApi('Integration')
  const {
    fetchMediaList,
    mediaList,
    total,
    loading,
    dispatchAddMedia,
    dispatchEditMedia,
    dispatchDeleteMedia,
    dispatchDownloadMedia,
  } = useMediaInfoApi()

  const [mediaTypeId, setMediaTypeId] = useState<number>()
  const [parentId, setParentId] = useState<number>()
  const [typeOpt, setTypeOpt] = useState<OptionsType[]>([])

  const [showVideo, setShowVideo] = useState(false)
  const [showAudio, setShowAudio] = useState(false)
  const [source, setSource] = useState('')

  const [filterForm] = Form.useForm()
  const { page, setPage, filters, updateFilters } = useTable(filterForm)

  useEffect(() => {
    if (!mediaTypeId) {
      return
    }
    fetchMediaList({
      ...page,
      mediaTypeId: mediaTypeId === -1 ? undefined : mediaTypeId,
      ...filters,
    })
  }, [fetchMediaList, filters, mediaTypeId, page])

  const [showAdd, setShowAdd] = useState(false)
  const [operate, setOperate] = useState('add')
  const [addForm] = Form.useForm()

  const handleAdd = () => {
    setShowAdd(true)
    setOperate('add')
    if (parentId && parentId > 0) {
      addForm.setFieldsValue({
        mediaTypeId: typeOpt[0].value,
      })
    }
  }

  const handleEdit = (record: MediaListType) => {
    setShowAdd(true)
    setOperate('edit')
    addForm.setFieldsValue(record)
  }

  const handleDelete = (record: MediaListType) => {
    dispatchDeleteMedia(
      {
        id: record.id,
      },
      () => {
        setPage((p) => {
          if (p.pageNum > 1 && mediaList.length === 1) {
            return {
              ...p,
              pageNum: p.pageNum - 1,
            }
          }
          return { ...p }
        })
      },
    )
  }

  const handleDownload = (record: MediaListType) => {
    dispatchDownloadMedia.run({
      id: record.id,
    })
  }

  const handlePlay = (record: MediaListType) => {
    if (VideoType.includes(record.suffix)) {
      setShowVideo(true)
    } else {
      setShowAudio(true)
    }
    setSource(record.imagePath + record.fileUrl)
  }

  const onActions = (type: string, record: MediaListType) => {
    switch (type) {
      case 'play':
        handlePlay(record)
        break
      case 'download':
        handleDownload(record)
        break
      case 'edit':
        handleEdit(record)
        break
      case 'delete':
        handleDelete(record)
        break
      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['play', 'download', 'edit', 'delete'],
    fixed: 'right',
    width: 200,
    onClick: onActions,
    disabled: (type: string, record: MediaListType) => {
      return (
        type === 'play' && !VideoType.includes(record.suffix) && !AudioType.includes(record.suffix)
      )
    },
  })

  const onTreeSelect = useCallback(
    (node: NodeType, opt) => {
      console.log(node, opt)
      setPage({ pageNum: 1 })
      setTypeOpt(opt)
      setMediaTypeId(node.id)
      setParentId(node.parentId)
    },
    [setPage],
  )

  const onFinish = (v: any) => {
    if (v.id) {
      dispatchEditMedia.run(v, () => {
        updateFilters()
        setShowAdd(false)
      })
      return
    }
    dispatchAddMedia.run(v, () => {
      setPage({ pageNum: 1 })
      setShowAdd(false)
    })
  }

  const onSearch = () => {
    updateFilters()
    setPage({ pageNum: 1 })
  }

  const onReset = () => {
    filterForm.resetFields()
    onSearch()
  }

  return (
    <MainWithFixedLeft tree={<ClassifyTree onSelect={onTreeSelect} />}>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={handleAdd} />}>
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="projectId">
            <Select
              style={{ width: 220 }}
              placeholder="请选择项目名称"
              options={projectOptions}
              allowClear
            />
          </Form.Item>
          <Form.Item name="mediaName">
            <Input style={{ width: 220 }} placeholder="请输入节目名称" />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={onReset}>重置</Button>
        </ButtonSeries>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={mediaList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading || dispatchDownloadMedia.loading}
      />
      <AddForm
        form={addForm}
        visible={showAdd}
        onFinish={onFinish}
        onCancel={() => setShowAdd(false)}
        typeOpt={typeOpt}
        projOpt={projectOptions}
        operateType={operate}
        confirmLoading={dispatchAddMedia.loading || dispatchEditMedia.loading}
      />
      <VideoPlayer visible={showVideo} onCancel={() => setShowVideo(false)} source={source} />
      <AudioPlayer visible={showAudio} onCancel={() => setShowAudio(false)} source={source} />
    </MainWithFixedLeft>
  )
}
export default ReleaseMedia
