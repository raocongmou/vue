import axios from "axios"

const instance = axios.create({
  baseURL: '',
  timeout: 10000
})

instance.interceptors.request.use((config) => config, (err) => err)
instance.interceptors.response.use((res) => res.data, (err) => err)

export default instance