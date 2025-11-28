import request from "@/utils/request"



export function GetLeftData(year) {
    return request({
      url: 'http://127.0.0.1:88/api/bigdata/group_3/left.php',
      method: 'get',
      params: {
        year
      }
    })
  }
  
  export function GetOption1(year) {
    return request({
      url: 'http://127.0.0.1:88/api/bigdata/group_3/option1.php',
      method: 'get',
      params: {
        year
      }
    })
  }
  export function GetOption2(year) {
    return request({
      url: 'http://127.0.0.1:88/api/bigdata/group_3/option2.php',
      method: 'get',
      params: {
        year
      }
    })
  }
  export function GetOption3(year) {
    return request({
      url: 'http://127.0.0.1:88/api/bigdata/group_3/option3.php',
      method: 'get',
      params: {
        year
      }
    })
  }
  export function GetOption4(year) {
    return request({
      url: 'http://127.0.0.1:88/api/bigdata/group_3/option4.php',
      method: 'get',
      params: {
        year
      }
    })
  }
  export function GetOption5(year) {
    return request({
      url: 'http://127.0.0.1:88/api/bigdata/group_3/option5.php',
      method: 'get',
      params: {
        year
      }
    })
  }
  
  export function GetRightData(year, options) {
    return request({
      url: 'http://127.0.0.1:88/api/bigdata/group_3/right.php',
      method: 'get',
      params: {
        year,...options
      }
    })
  }