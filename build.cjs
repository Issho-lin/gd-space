/*
 * @Author: linqibin
 * @Date: 2023-06-25 10:49:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-29 11:24:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
const { spawn } = require('child_process')
const fs = require('fs')

const args = process.argv.find((arg) => arg.startsWith('--ip='))

if (!args) {
  console.warn('请使用--ip=xxx指定ip地址')
  return
}

const ip = args.split('=')[1]
const VITE_APP_IP = `${ip.startsWith('http') ? ip : 'http://' + ip}`

console.log(`ip=${VITE_APP_IP}`)

const filePath = './.env.cmd'
const content = `
VITE_APP_ENV=prod
VITE_APP_IP=${VITE_APP_IP}
`

fs.access(filePath, (err) => {
  if (err) {
    console.log(`文件${filePath}不存在，将创建文件并写入内容`)
    fs.writeFile(filePath, content, (err) => {
      if (err) throw err
      console.log(`文件${filePath}创建并写入成功`)
    })
  } else {
    console.log(`文件${filePath}已存在，将写入内容`)
    fs.writeFile(filePath, content, (err) => {
      if (err) throw err
      console.log(`文件${filePath}写入成功`)
    })
  }
})

const command = (...args) => {
  return new Promise((resolve) => {
    const proc = spawn(...args)
    proc.stdout.pipe(process.stdout)
    proc.stderr.pipe(process.stderr)
    proc.on('close', () => resolve())
  })
}

command(process.platform === 'win32' ? 'yarn.cmd' : 'yarn', [
  'run',
  'build:runcmd',
])
