/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-19 11:35:24
 * @Description: 文件相关公共处理方法
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { message } from 'antd'
import Compressor from 'compressorjs'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import JSZip from 'jszip'
import Exceljs from 'exceljs'
import FileSaver from 'file-saver'

// 二进制容器
const getUnit8Arr = (dataUrl: string) => {
  const arr = dataUrl.split(',')
  const mime = arr[0].match(/:(.*?);/)?.[1]
  const bstr = window.atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n)
  }
  return { u8arr, mime }
}

// dataURL转blob
export const dataUrlToBlob = (dataUrl: string) => {
  const unit8 = getUnit8Arr(dataUrl)
  return new Blob([unit8.u8arr], { type: unit8.mime })
}

// dataUrl转file
export const dataUrlToFile = (dataUrl: string, fileName: string) => {
  const unit8 = getUnit8Arr(dataUrl)
  return new File([unit8.u8arr], fileName, { type: unit8.mime })
}

// blob转file
export const blobToFile = (blob: Blob) => {
  return new File([blob], blob.name, { type: blob.type })
}

export const linkDownload = (url: string, fileName: string) => {
  const a = document.createElement('a')
  // const e = document.createEvent('MouseEvents')
  // e.initEvent('click', false, false)
  a.href = url
  // a.target = '_blank'
  // 对于blob，edge必须有download属性，且普通url只有edge可以指定文件名
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  // a.dispatchEvent(e)
  document.body.removeChild(a)
}

export const downloadAsBuffer = async (url: string, fileName: string) => {
  const res = await fetch(url, {
    method: 'get',
    // @ts-ignore
    responseType: 'arraybuffer',
  })
  if (res.status !== 200) {
    return res.json()
  }
  const blob = await res.arrayBuffer()
  const data = new Blob([blob], {
    type: 'application/octet-stream',
    // @ts-ignore
    'Content-Disposition': 'attachment',
  })
  const link = window.URL.createObjectURL(data)
  linkDownload(link, fileName)
  window.URL.revokeObjectURL(link)
}

export const dispatchDownload = (data: any, fileName: string) => {
  if (
    navigator.userAgent.includes('Firefox') &&
    (fileName.includes('.pdf') || fileName.includes('.mp4')) &&
    typeof data === 'string'
  ) {
    downloadAsBuffer(data, fileName)
    return
  }
  // ie
  if (window.navigator.msSaveBLob && typeof data === 'object') {
    return window.navigator.msSaveBLob(data, fileName)
  }
  const url = typeof data === 'string' ? data : window.URL.createObjectURL(data)
  linkDownload(url, fileName)
}

// 下载excel
export const downloadExcel = (res: { data: any; fileName: string }) => {
  const { data, fileName } = res
  if (!data) {
    message.info('文件为空，无法下载')
    return
  }
  dispatchDownload(data, fileName)
}

// 下载图片
export const downloadImage = (data: any, name: string) => {
  if (!data) {
    message.info('图片为空，无法下载')
    return
  }
  dispatchDownload(data, name)
}

// canvas转图片并下载
export const canvasToImage = (canvas: HTMLCanvasElement, name: string, suffix = 'png') => {
  const url = canvas.toDataURL(`image/${suffix}`)
  if (window.navigator.msSaveBLob) {
    return window.navigator.msSaveBLob(new Blob([getUnit8Arr(url).u8arr]), `${name}.${suffix}`)
  }
  dispatchDownload(url, `${name}.${suffix}`)
}

// file转base64
export const fileToBase64 = (file: File) => {
  return new Promise<string | ArrayBuffer | null>((resolve) => {
    const reader = new FileReader()
    reader.addEventListener('load', () => {
      resolve(reader.result)
    })
    reader.readAsDataURL(file)
  })
}

export const fileToText = (file: File) => {
  return new Promise<any>((resolve, reject) => {
    const reader = new FileReader()
    reader.addEventListener('load', (e) => {
      try {
        const data = e?.target?.result
        resolve(data)
      } catch (err: any) {
        reject(err)
      }
    })
    reader.readAsText(new Blob([file]), 'utf-8')
  })
}

// 图片压缩
export const compressor = (file: File, quality = 0.6) => {
  console.log(quality)
  return new Promise<File>((resolve) => {
    new Compressor(file, {
      quality,
      convertSize: 1000000,
      success: (blob) => {
        const _file = blobToFile(blob)
        resolve(_file)
      },
    })
  })
}

// 导出PDF
export const exportPDF = async (node: HTMLElement, name: string) => {
  const canvas = await html2canvas(node, {
    allowTaint: true,
    scale: 2,
    useCORS: true,
  })
  const { width: contentWidth, height: contentHeight } = canvas
  const [a4Width, a4Height] = [595.28, 841.89]
  const pageHeight = (contentWidth / a4Width) * a4Height
  let leftHeight = contentHeight
  let position = 0
  const imgWidth = a4Width
  const imgHeight = (a4Width / contentWidth) * contentHeight

  const pageData = canvas.toDataURL('image/png', 1.0)

  const pdf = new jsPDF('portrait', 'pt', 'a4')

  if (leftHeight < pageHeight) {
    pdf.addImage(pageData, 'PNG', 0, 0, imgWidth, imgHeight)
  } else {
    while (leftHeight > 0) {
      pdf.addImage(pageData, 'JPEG', 0, position, imgWidth, imgHeight)
      leftHeight -= pageHeight
      position -= 841.89
      if (leftHeight > 0) {
        pdf.addPage()
      }
    }
  }
  pdf.save(`${name}.pdf`)
}

export const readBuffer = (file: File, start = 0, end = 8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      resolve(reader.result)
    }
    reader.onerror = reject
    reader.readAsArrayBuffer(file.slice(start, end))
  })
}

export const downloadFilesAsZip = (
  files: {
    data: Blob
    fileName: string
  }[],
  folderName: string,
) => {
  const zip = new JSZip()
  const folder = zip.folder(folderName)
  if (!folder) {
    return
  }
  files.forEach((file) => {
    folder.file(file.fileName, file.data)
  })
  zip.generateAsync({ type: 'blob' }).then((res) => {
    dispatchDownload(res, folderName + '.zip')
  })
}

export const exportExcelForTable = (
  sheets: {
    columns: { key: string; title: string; width?: number; exportWidth?: number }[]
    dataSource: Record<string, any>[]
    sheetName: string
  }[],
  fileName: string,
) => {
  const workbook = new Exceljs.Workbook()
  sheets.forEach((item) => {
    const sheet = workbook.addWorksheet(item.sheetName)
    sheet.columns = item.columns.map((o) => ({
      header: o.title,
      key: o.key,
      width: o.exportWidth ?? o.width ?? 40,
    }))
    sheet.addRows(item.dataSource)
  })
  workbook.xlsx.writeBuffer().then((buffer) => {
    const file = new Blob([buffer], {
      type: 'application/octet-stream',
    })
    FileSaver.saveAs(file, fileName + '.xlsx')
  })
}
