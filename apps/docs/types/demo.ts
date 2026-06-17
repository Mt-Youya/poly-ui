import type { ComponentType } from "react"

/** 与 FrameworkCode 的 Framework 类型保持一致（首字母大写） */
export interface DemoCode {
  React?: string
  Vue?: string
  Svelte?: string
  Solid?: string
}

export interface DemoConfig {
  /** 唯一标识，用于 React key */
  id: string
  /** 展示标题 */
  title: string
  /** i18n key，传给 t(dict, descriptionKey)；不传则不渲染描述 */
  descriptionKey?: string
  /** React 组件，渲染在 Preview 里 */
  component: ComponentType
  /** 各框架代码字符串，传给 FrameworkCode */
  code: DemoCode
}
