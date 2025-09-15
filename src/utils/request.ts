import axios from 'axios'
import { message } from 'antd'
import qs from 'qs'
import { getAuthorization } from '@/utils/tool'
import host from '@/api/host'
import type { AxiosRequestConfig, ResponseType } from 'axios'
import type { MessageType } from 'antd/es/message/interface'
import { history } from './history'

type IResponse<T> = {
  code: number
  data: T
  message: string
  apiId: string
}

type ToastType = {
  type: 'warning' | 'error' | 'success'
  content: string
  onClose?: () => void
  duration?: number
}

let msg: MessageType | null = null

const toast = ({ type, content, onClose, duration = 2 }: ToastType) => {
  if (!msg) {
    msg = message[type](content, duration, () => {
      msg = null
      onClose?.()
    })
  }
}

const Axios = axios.create({
  baseURL: host.env,
  withCredentials: false,
})

Axios.interceptors.request.use((config) => {
  // console.log(config)
  if (!navigator.onLine) {
    toast({
      type: 'error',
      content: '网络已断开，请检查网络',
    })
  }
  const access = getAuthorization()
  if (access) {
    config.headers.Authorization = access.Authorization.Authorization
  }
  return config
})

Axios.interceptors.response.use(
  (response) => {
    const { data: res, config } = response
    // console.log(res, config)
    if (config?.responseType === 'blob') {
      // @ts-ignore
      const contentType = response.headers.get('content-type')
      // console.log(contentType)
      if (!contentType?.startsWith('application/json')) {
        let fileName = ''
        // @ts-ignore
        const contentDisposition = response.headers.get('content-disposition')
        if (contentDisposition) {
          const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/
          const matches = filenameRegex.exec(contentDisposition)
          if (matches !== null && matches[1]) {
            fileName = decodeURIComponent(matches[1].replace(/['"]/g, ''))
          }
        }
        // @ts-ignore
        const fileSize = response.headers.get('file-size')
        // console.log(res)
        return {
          data: new Blob([res]),
          fileName,
          fileSize,
        }
      } else {
        const reader = new FileReader()
        reader.readAsText(res)
        return new Promise((resolve) => {
          reader.onload = (e: any) => {
            const rst = JSON.parse(e.target.result)
            message.info(rst.message)
            resolve(rst)
          }
        })
      }
    }
    // token失效
    if (res.code === 401 || res.code === 110) {
      toast({
        type: 'warning',
        content: res.message,
        duration: 1,
        onClose: () => {
          // location.href = '/login'
          history.push('/login')
        },
      })
      return
    }
    // 异常
    // @ts-ignore
    if (res.code && res.code !== 200 && res.message && !config?.extra?.__NO_WARNING__) {
      toast({
        type: 'warning',
        content: res.message,
      })
    }
    // 操作成功
    if (
      config.method?.toUpperCase() !== 'GET' &&
      res.code === 200 &&
      res.message &&
      // @ts-ignore
      !config?.extra?.__NO_SURVEY__
    ) {
      toast({
        type: 'success',
        content: res.message,
      })
    }
    if (typeof res.data === 'object' && res.data !== null) {
      res.data.data = res.data.data ?? res.data.records ?? []
    }
    return res
  },
  (error) => {
    // console.log(error)
    // 响应错误处理
    const { data } = error.response ?? {}
    if (data?.message) {
      toast({
        type: 'warning',
        content: data.message,
        duration: 1,
        onClose: () => {
          if (data.code === 401) {
            // location.href = '/login'
            history.push('/login')
          }
        },
      })
    } else {
      toast({
        type: 'warning',
        content: error.message,
      })
    }
    return Promise.reject(error)
  },
)

export let cancelRequest = (cancelMsg: string) => {
  // 取消请求
  console.log(cancelMsg)
}
async function request<T>(config: AxiosRequestConfig<any>) {
  const res: any = await Axios.request({
    ...config,
    cancelToken: new axios.CancelToken(function executor(c) {
      cancelRequest = c
    }),
  })
  return {
    ...res,
    apiId: config.url,
  } as Promise<IResponse<T>>
}

export function GET<T>(
  url: string,
  params?: Record<string, any>,
  responseType?: ResponseType,
  extra?: Record<string, any>,
  headers?: Record<string, any>,
) {
  return request<T>({
    url,
    method: 'GET',
    params,
    responseType,
    paramsSerializer: (param) => qs.stringify(param, { arrayFormat: 'repeat' }),
    headers: {
      'Content-Type': 'application/json;charset=UTF-8',
      ...headers,
    },
    // @ts-ignore
    extra,
  })
}

export function POST<T>(
  url: string,
  body?: Record<string, any>,
  responseType?: ResponseType,
  extra?: Record<string, any>,
  headers?: Record<string, any>,
) {
  return request<T>({
    url,
    method: 'POST',
    data: JSON.stringify(body),
    headers: {
      'Content-Type': 'application/json;charset=UTF-8',
      ...headers,
    },
    responseType,
    // @ts-ignore
    extra,
  })
}

export function POSTENCODED<T>(url: string, body?: Record<string, any>) {
  return request<T>({
    url,
    method: 'POST',
    data: qs.stringify(body),
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  })
}

export function POSTFORM<T>(
  url: string,
  data?: Record<string, any>,
  responseType?: ResponseType,
  extra?: Record<string, any>,
) {
  const formData = new FormData()
  if (data) {
    Object.keys(data).forEach((key) => {
      if (typeof data[key] === 'string') {
        data[key] = data[key].trim()
      }
      formData.append(key, data[key])
    })
  }
  return request<T>({
    url,
    method: 'POST',
    data: formData,
    responseType,
    // @ts-ignore
    extra,
  })
}

export function PUT<T>(
  url: string,
  data?: Record<string, any>,
  responseType?: ResponseType,
  extra?: Record<string, any>,
) {
  return request<T>({
    url,
    method: 'PUT',
    data: JSON.stringify(data),
    headers: {
      'Content-Type': 'application/json;charset=UTF-8',
    },
    responseType,
    // @ts-ignore
    extra,
  })
}

export function DELETE<T>(url: string, params?: Record<string, any>) {
  return request<T>({
    url,
    method: 'DELETE',
    params,
  })
}
