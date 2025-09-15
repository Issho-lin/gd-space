/*
 * @Author: linqibin
 * @Date: 2024-06-20 15:47:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-20 16:49:01
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Vditor from 'vditor'
import 'vditor/dist/index.css'
import { uploadMediaUrl } from '@/api/facility/knowledgeBase/repo'
import { useEffect, useImperativeHandle, useRef } from 'react'
import { useStyleStore } from '@store/style'
import host from '@/api/host'
import { getAuthorization } from '@/utils/tool'
import React from 'react'
import { useTranslation } from 'react-i18next'
interface IP {
  value?: string
  onChange?: (v: string) => void
  cache?: boolean
  cacheKey?: string
}
const MdEditor: React.ForwardRefRenderFunction<Vditor | undefined, IP> = (
  { value, onChange, cache = false, cacheKey },
  ref,
) => {
  const { t } = useTranslation('components')
  const vditor = useRef<Vditor>()
  const theme = useStyleStore((state) => state.theme)
  useEffect(() => {
    if (theme === 'light') {
      vditor.current?.setTheme('classic', 'light')
    } else {
      vditor.current?.setTheme('dark', 'dark')
    }
  }, [theme])
  useEffect(() => {
    if (vditor.current) {
      if (value) {
        vditor.current.setValue(value)
      }
      return
    }
    vditor.current = new Vditor('vditor', {
      width: '100%',
      height: 500,
      outline: {
        enable: true,
        position: 'right',
      },
      upload: {
        url: host.env + uploadMediaUrl,
        headers: getAuthorization()?.Authorization as any,
        fieldName: 'file',
        success: (_editor, msg) => {
          const url = JSON.parse(msg).data
          vditor.current?.insertValue(`![${t('$图片$')}](${url})`)
        },
      },
      cache: {
        enable: cache,
        id: cacheKey,
      },
      after: () => {
        if (value) {
          vditor.current?.setValue(value)
        }
      },
      ctrlEnter: (md) => {
        console.log('blur---', md)
        onChange?.(md)
      },
      theme: theme === 'light' ? 'classic' : 'dark',
      preview: {
        theme: {
          current: theme,
        },
      },
      // cdn: location.origin,
      // preview: {
      //   theme: {
      //     path: location.origin + '/dist/css/content-theme',
      //     current: 'light'
      //   }
      // },
      // hint: {
      //   parse: false
      // }
    })
  }, [value, theme, onChange, cache, cacheKey])
  useImperativeHandle(ref, () => vditor.current)
  return <div id="vditor" className="vditor" />
}
export default React.forwardRef(MdEditor)
