/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:17:57
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-04 18:20:11
 * @Description: 
 * 
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import nprogress from 'nprogress'
import { useEffect } from 'react'
import 'nprogress/nprogress.css'

const NProgress: React.FC = () => {
  useEffect(() => {
    nprogress.start()
    return () => {
      nprogress.done()
    }
  }, [])
  return null
}
export default NProgress