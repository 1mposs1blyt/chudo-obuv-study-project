import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
import type { AppApi } from '../shared/types'

// Custom APIs for renderer
const api: AppApi = {
  login: (login) => ipcRenderer.invoke('auth:login', login),
  logout: () => ipcRenderer.invoke('auth:logout'),
  getCatalog: () => ipcRenderer.invoke('catalog:list'),
  createOrder: (items) => ipcRenderer.invoke('orders:create', items)
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
