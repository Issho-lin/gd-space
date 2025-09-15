/*
 * @Author: linqibin
 * @Date: 2023-01-13 10:17:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-11 15:04:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
  },
  {
    key: 'mediaName',
    title: '节目名称',
    ellipsis: true,
  },
  {
    key: 'mediaTypeName',
    title: '节目分类',
    ellipsis: true,
  },
  {
    key: 'mediaInfo',
    title: '文件内容',
    ellipsis: true,
  },
  {
    key: 'remark',
    title: '备注',
    ellipsis: true,
  },
]

export const VideoType = ['MOV', '3GP', 'FLV', 'F4V', 'MP4', 'WEBM']

export const AudioType = ['MP3', 'MAV', 'FLAC', 'OGG', 'AAC', 'WAV', 'M4A', 'M4R']

export const DocsType = ['TXT', 'DOC', 'WPS', 'RTF', 'HTM', 'PDF']

export const ImageType = ['BMP', 'GIF', 'JPG', 'PIC', 'PNG', 'TIF']
