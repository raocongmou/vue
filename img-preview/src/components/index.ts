import ImgPreview from './ImgPreview/index.vue'

const components = [
  ImgPreview
]

const install = (app: any) => {
  components.forEach((component) => {
    app.component(component.name, component)
  })
}
export default {
  install,
  ...components,
}