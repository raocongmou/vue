## im

### 消息机制

- IM消息通过websocket处理
- 附件上传/下载还是通过http接口来处理，需要先上传再发送IM消息
- 接收者不在线时，下次上线时收到消息
- A登录单个客户端，A发送给B，B收到消息
- A同时登录多个客户端（A1和A2），A1发送给B时，A2和B同时会收到消息
- A和B都同时登录多个客户端（A1/A2/B1/B2），A1发送给B时，A2/B1/B2同时会收到消息

### 连接方式

测试地址：

ws://oa-api-origin.8635959.xyz/im/chat?Authorization={token}

或

wss://oa-api-origin.8635959.xyz/im/chat?Authorization={token}

登录后传递真实的token

### 心跳包

暂定每20s传递一个ping，服务器会响应pong。这样不会掉线，这部分待优化。

### 发送消息

- message_id 消息ID： 前端创建ID，随机个uuid即可。这样有错误时方便定位。

- ref_message_id 关联消息ID： 引用其他信息

- message_type 消息类型： private 私聊 / group 群聊 
- content_type消息类型：text 文本 / image 图片 / file 文件 / shake 抖一抖（群不能抖）
- content 消息内容: text 文本内容 / image 图片附件ID / file 文件附件ID / shake 空
- to_user_id 接收者用户ID：私聊时传
- group_id 群组ID： 群聊时传

```
// 私聊文本
{"message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_type":"private","content_type":"text","content":"测试消息","to_user_id":2}
// 私聊文本关联
{"message_id":"e173efbe-730e-4c3a-bde7-dda8f854c7f7","ref_message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_type":"private","content_type":"text","content":"测试消息","to_user_id":2}
// 私聊图片
{"message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_type":"private","content_type":"image","content":"c493bae2-7f6d-4c5e-ac94-f64721c17b0d","to_user_id":2}
// 私聊附件
{"message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_type":"private","content_type":"file","content":"c493bae2-7f6d-4c5e-ac94-f64721c17b0d","to_user_id":2}
// 私聊抖一抖
{"message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_type":"private","content_type":"shake","to_user_id":2}
// 群聊文本
{"message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_type":"group","content_type":"text","content":"测试消息","group_id":2}
// 私聊图片
{"message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_type":"group","content_type":"image","content":"c493bae2-7f6d-4c5e-ac94-f64721c17b0d","group_id":2}
// 私聊附件
{"message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_type":"group","content_type":"file","content":"c493bae2-7f6d-4c5e-ac94-f64721c17b0d","group_id":2}

```

### 接收消息

字段略有不同，消息类型多两种。系统通知和错误信息 直接给个几秒钟自动关闭的提示即可，一般不用。

- message_id 消息ID uuid
- ref_message_id 关联消息ID： 引用其他信息 / 错误信息中关联原始信息
- message_time 消息时间
- message_type 消息类型：private私聊 / group 群聊 / system 系统通知 / error 错误信息
- content_type消息类型：text 文本 / image 图片 / file 文件 / shake 抖一抖（群里不能抖）
- content 消息内容: text 文本内容 / image 图片附件ID / file 文件附件ID / shake 空
- from_user_id  发送者用户ID
- to_user_id 接收者用户ID
- group_id 群组ID

```
// 返回示例
{"message_id":"8fe5dbf5-f850-487a-ba86-e56a424e039e","message_time":"2023-11-05T17:15:52.4260006+08:00","message_type":"private","content_type":"image","content":"c493bae2-7f6d-4c5e-ac94-f64721c17b0d","from_user_id":1,"to_user_id":2,"group_id":0}
```

