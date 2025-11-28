import request from "@/utils/request"

export function getBigScreeInfo(year) {
  return request({
    url: 'http://127.0.0.1:88/api/bigdata/main.php',
    method: 'get',
    params: {
      year
    }
  })
}
