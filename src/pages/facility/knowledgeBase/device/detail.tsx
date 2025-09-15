/*
 * @Author: linqibin
 * @Date: 2023-08-16 14:11:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 17:19:14
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/detail'
import { useApi, useLocation } from '@/hooks'
import { useEffect } from 'react'
import Vditor from 'vditor'
import { initOutline } from './outline'
import 'vditor/dist/index.css'
import styles from './detail.module.less'
import { ClockCircleOutlined, FolderOpenOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useStyleStore } from '@store/style'

const DeviceKnowledgeBaseDetail: React.FC = () => {
  const { query } = useLocation()

  const {
    KnowledgeBaseRepo: { useKnowledgeBaseRepoDetailApi },
  } = useApi('Facility')

  const { getKnowledgeBaseDetail, KnowledgeBaseDetail } = useKnowledgeBaseRepoDetailApi()

  useEffect(() => {
    if (+query.id) {
      getKnowledgeBaseDetail({
        id: +query.id,
      })
    }
  }, [getKnowledgeBaseDetail, query.id])

  const theme = useStyleStore((state) => state.theme)

  useEffect(() => {
    const preview = document.getElementById('preview')
    const outline = document.getElementById('outline')
    if (!preview || !outline || !KnowledgeBaseDetail?.content) {
      return
    }
    console.log(KnowledgeBaseDetail)
    Vditor.preview(preview as HTMLDivElement, KnowledgeBaseDetail.content, {
      hljs: { style: 'github' },
      mode: theme as any,
      markdown: { toc: true },
      anchor: 1,
      theme: { current: theme },
      // cdn: location.origin,
      after: () => {
        if (window.innerWidth <= 768) {
          return
        }
        Vditor.outlineRender(preview, outline)
        if (outline.innerText.trim() !== '') {
          outline.style.display = 'block'
          initOutline()
        }
        const anchorElements = outline.querySelectorAll('[data-target-id]')
        anchorElements[0].classList.add('vditor-outline__item--current')
        anchorElements.forEach((ele) => {
          ele.addEventListener('click', () => {
            ele.classList.add('vditor-outline__item--current')
            anchorElements.forEach((e) => {
              if (e !== ele) {
                e.classList.remove('vditor-outline__item--current')
              }
            })
            const attr = ele.getAttribute('data-target-id')
            // console.log(attr)
            const target = preview.querySelector(`#${attr}`)
            setTimeout(() => {
              target?.scrollIntoView({ behavior: 'smooth' })
            }, 100)
          })
        })
      },
    })
  }, [KnowledgeBaseDetail, theme])

  return (
    <Layout title="详情">
      <div className={styles.header}>
        <div className={styles.title}>{KnowledgeBaseDetail?.title}</div>
        <div className={styles.desc}>
          <span className={styles.time}>
            <ClockCircleOutlined style={{ marginRight: 4 }} />
            最近更新时间：
            {KnowledgeBaseDetail?.updateTime
              ? dayjs(KnowledgeBaseDetail.updateTime).format('YYYY-MM-DD HH:mm:ss')
              : '--'}
          </span>
          <span>
            <FolderOpenOutlined style={{ marginRight: 4 }} />
            {query.repoType === 'DEVICE' ? '设备' : query.repoType === 'REPAIR' ? '维修' : ''}知识库
          </span>
        </div>
      </div>
      <div className={styles.content}>
        <div id="preview-scroll" className={styles.left}>
          <div id="preview" />
        </div>
        <div className={styles.right}>
          <div id="outline" />
        </div>
      </div>
    </Layout>
  )
}
export default DeviceKnowledgeBaseDetail
