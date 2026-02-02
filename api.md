# 游记API文档

## 概述
本文档描述了旅游助手应用的游记模块API，包括游记的创建、查询、点赞和收藏等功能。

## 基础信息
- 基础路径: `/api/travels`
- 支持格式: JSON
- 认证方式: 部分接口需要用户认证

## 通用返回格式
所有API返回格式统一为：
```json
{
  "code": 200,           // 状态码，200表示成功
  "message": "success",  // 状态信息
  "data": {}             // 返回数据，根据接口不同而变化
}
```

## 通用参数说明

API支持两种参数传递方式：

1. **标准URL参数**: 直接在URL中传递参数，如 `/api/travels?keyword=西湖&page=0&size=10&currentUserId=1`

2. **JSON参数包装**: 将所有参数包装在一个JSON对象中，通过params参数传递，如 `/api/travels?params={"keyword":"西湖","page":0,"size":10,"currentUserId":1}`

**注意**：当同时使用两种方式传递相同参数时，URL参数优先级更高。

## API列表

### 1. 游记发布

**接口说明**：发布新的游记

- **URL**: `/api/travels`
- **方法**: `POST`
- **请求体**:
  ```json
  {
    "content": "今天去了西湖，景色真美！",
    "image": "http://example.com/images/westlake.jpg",
    "userId": 1
  }
  ```
- **参数说明**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | content | String | 是 | 游记内容 |
  | image | String | 否 | 游记图片URL |
  | userId | Long | 是 | 发布用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "发布成功",
    "data": {
      "id": 1,
      "content": "今天去了西湖，景色真美！",
      "image": "http://example.com/images/westlake.jpg",
      "userId": 1,
      "userNickname": "旅行者",
      "userAvatar": "http://example.com/avatars/user1.jpg",
      "views": 0,
      "favorites": 0,
      "likes": 0,
      "liked": false,
      "favorited": false,
      "isLike": false,
      "isCollect": false,
      "createdAt": "2025-03-30T10:15:30",
      "updatedAt": "2025-03-30T10:15:30"
    }
  }
  ```

### 2. 游记修改

**接口说明**：修改已发布的游记

- **URL**: `/api/travels/{id}`
- **方法**: `PUT`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | id | Long | 是 | 游记ID |

- **请求体**:
  ```json
  {
    "content": "今天去了西湖，景色真美！天气也很好！",
    "image": "http://example.com/images/westlake_new.jpg",
    "userId": 1
  }
  ```

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "修改成功",
    "data": {
      "id": 1,
      "content": "今天去了西湖，景色真美！天气也很好！",
      "image": "http://example.com/images/westlake_new.jpg",
      "userId": 1,
      "userNickname": "旅行者",
      "userAvatar": "http://example.com/avatars/user1.jpg",
      "views": 10,
      "favorites": 5,
      "likes": 8,
      "liked": false,
      "favorited": false,
      "isLike": false,
      "isCollect": false,
      "createdAt": "2025-03-30T10:15:30",
      "updatedAt": "2025-03-30T11:20:45"
    }
  }
  ```

### 3. 游记列表查询

**接口说明**：获取游记列表，支持关键词搜索和分页。登录用户可自动获取点赞和收藏状态。

- **URL**: `/api/travels`
- **方法**: `GET`
- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | keyword | String | 否 | 搜索关键词 |
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | currentUserId | Long | 否 | 当前用户ID，用于获取点赞和收藏状态。如果用户已登录，可不传此参数，系统将自动使用登录用户ID |
  | params | String | 否 | JSON格式的参数包装，可包含上述所有参数 |

- **请求示例**:
  ```
  // 方式1：标准URL参数
  GET /api/travels?keyword=西湖&page=0&size=10&currentUserId=1
  
  // 方式2：JSON参数包装
  GET /api/travels?params={"keyword":"西湖","page":0,"size":10,"currentUserId":1}
  ```

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "content": "今天去了西湖，景色真美！",
          "image": "http://example.com/images/westlake.jpg",
          "userId": 1,
          "userNickname": "旅行者",
          "userAvatar": "http://example.com/avatars/user1.jpg",
          "views": 10,
          "favorites": 5,
          "likes": 8,
          "liked": true,
          "favorited": false,
          "isLike": true,
          "isCollect": false,
          "createdAt": "2025-03-30T10:15:30",
          "updatedAt": "2025-03-30T10:15:30"
        },
        // 更多游记...
      ],
      "pageable": {
        "sort": {
          "sorted": true,
          "unsorted": false,
          "empty": false
        },
        "pageNumber": 0,
        "pageSize": 10,
        "offset": 0,
        "paged": true,
        "unpaged": false
      },
      "totalElements": 50,
      "totalPages": 5,
      "last": false,
      "first": true,
      "sort": {
        "sorted": true,
        "unsorted": false,
        "empty": false
      },
      "numberOfElements": 10,
      "size": 10,
      "number": 0,
      "empty": false
    }
  }
  ```

### 4. 用户游记列表

**接口说明**：获取指定用户的游记列表。登录用户可自动获取点赞和收藏状态。

- **URL**: `/api/travels/user/{userId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | currentUserId | Long | 否 | 当前用户ID，用于获取点赞和收藏状态。如果用户已登录，可不传此参数，系统将自动使用登录用户ID |
  | params | String | 否 | JSON格式的参数包装，可包含上述所有参数 |

- **请求示例**:
  ```
  // 方式1：标准URL参数
  GET /api/travels/user/2?page=0&size=10&currentUserId=1
  
  // 方式2：JSON参数包装
  GET /api/travels/user/2?params={"page":0,"size":10,"currentUserId":1}
  ```

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "content": "今天去了西湖，景色真美！",
          "image": "http://example.com/images/westlake.jpg",
          "userId": 1,
          "userNickname": "旅行者",
          "userAvatar": "http://example.com/avatars/user1.jpg",
          "views": 10,
          "favorites": 5,
          "likes": 8,
          "liked": true,
          "favorited": false,
          "isLike": true,
          "isCollect": false,
          "createdAt": "2025-03-30T10:15:30",
          "updatedAt": "2025-03-30T10:15:30"
        },
        // 更多游记...
      ],
      // 分页信息...同上
    }
  }
  ```

### 5. 游记详情

**接口说明**：获取游记的详细信息。登录用户可自动获取点赞和收藏状态。

- **URL**: `/api/travels/{id}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | id | Long | 是 | 游记ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | currentUserId | Long | 否 | 当前用户ID，用于获取点赞和收藏状态。如果用户已登录，可不传此参数，系统将自动使用登录用户ID |
  | params | String | 否 | JSON格式的参数包装，可包含上述所有参数 |

- **请求示例**:
  ```
  // 方式1：标准URL参数
  GET /api/travels/1?currentUserId=1
  
  // 方式2：JSON参数包装
  GET /api/travels/1?params={"currentUserId":1}
  ```

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "content": "今天去了西湖，景色真美！",
      "image": "http://example.com/images/westlake.jpg",
      "userId": 1,
      "userNickname": "旅行者",
      "userAvatar": "http://example.com/avatars/user1.jpg",
      "views": 10,
      "favorites": 5,
      "likes": 8,
      "liked": true,
      "favorited": false,
      "isLike": true,
      "isCollect": false,
      "createdAt": "2025-03-30T10:15:30",
      "updatedAt": "2025-03-30T10:15:30"
    }
  }
  ```

### 6. 增加浏览量

**接口说明**：增加游记的浏览量

- **URL**: `/api/travels/{id}/view`
- **方法**: `POST`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | id | Long | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "操作成功",
    "data": null
  }
  ```

### 7. 点赞游记

**接口说明**：给游记点赞

- **URL**: `/api/likes/travel/{travelId}`
- **方法**: `POST`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "点赞成功",
    "data": null
  }
  ```
- **已点赞响应**:
  ```json
  {
    "code": 200,
    "message": "已点赞",
    "data": null
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 8. 取消点赞

**接口说明**：取消游记的点赞

- **URL**: `/api/likes/travel/{travelId}`
- **方法**: `DELETE`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "取消点赞成功",
    "data": null
  }
  ```
- **未点赞响应**:
  ```json
  {
    "code": 200,
    "message": "未点赞",
    "data": null
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 9. 获取点赞状态

**接口说明**：获取用户是否点赞了游记

- **URL**: `/api/likes/travel/{travelId}/status`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": true  // true表示已点赞，false表示未点赞
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 10. 获取当前用户点赞的游记列表

**接口说明**：获取当前登录用户点赞的所有游记

- **URL**: `/api/likes/user`
- **方法**: `GET`
- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | params | String | 否 | JSON格式的参数包装，可包含上述所有参数 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "content": "今天去了西湖，景色真美！",
          "image": "http://example.com/images/westlake.jpg",
          "userId": 2,
          "userNickname": "西湖旅人",
          "userAvatar": "http://example.com/avatars/user2.jpg",
          "views": 10,
          "favorites": 5,
          "likes": 8,
          "liked": true,
          "favorited": false,
          "isLike": true,
          "isCollect": false,
          "createdAt": "2025-03-30T10:15:30",
          "updatedAt": "2025-03-30T10:15:30"
        },
        // 更多游记...
      ],
      // 分页信息...
    }
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 11. 获取用户点赞的游记数量

**接口说明**：获取当前登录用户点赞的游记总数

- **URL**: `/api/likes/user/count`
- **方法**: `GET`

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": 42  // 点赞总数
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 12. 获取指定用户点赞的游记列表

**接口说明**：获取指定用户点赞的所有游记

- **URL**: `/api/likes/user/{userId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | params | String | 否 | JSON格式的参数包装，可包含上述所有参数 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "content": "今天去了西湖，景色真美！",
          "image": "http://example.com/images/westlake.jpg",
          "userId": 2,
          "userNickname": "西湖旅人",
          "userAvatar": "http://example.com/avatars/user2.jpg",
          "views": 10,
          "favorites": 5,
          "likes": 8,
          "liked": true,
          "favorited": false,
          "isLike": true,
          "isCollect": false,
          "createdAt": "2025-03-30T10:15:30",
          "updatedAt": "2025-03-30T10:15:30"
        },
        // 更多游记...
      ],
      // 分页信息...
    }
  }
  ```
- **参数错误响应**:
  ```json
  {
    "code": 400,
    "message": "缺少用户ID",
    "data": null
  }
  ```

### 13. 收藏游记

**接口说明**：收藏游记

- **URL**: `/api/favorites/travel/{travelId}`
- **方法**: `POST`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "收藏成功",
    "data": null
  }
  ```
- **已收藏响应**:
  ```json
  {
    "code": 200,
    "message": "已收藏",
    "data": null
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 14. 取消收藏

**接口说明**：取消游记的收藏

- **URL**: `/api/favorites/travel/{travelId}`
- **方法**: `DELETE`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "取消收藏成功",
    "data": null
  }
  ```
- **未收藏响应**:
  ```json
  {
    "code": 200,
    "message": "未收藏",
    "data": null
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 15. 获取收藏状态

**接口说明**：获取用户是否收藏了游记

- **URL**: `/api/favorites/travel/{travelId}/status`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": true  // true表示已收藏，false表示未收藏
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 16. 获取当前用户收藏的游记列表

**接口说明**：获取当前登录用户收藏的所有游记

- **URL**: `/api/favorites/user`
- **方法**: `GET`
- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | params | String | 否 | JSON格式的参数包装，可包含上述所有参数 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "content": "今天去了西湖，景色真美！",
          "image": "http://example.com/images/westlake.jpg",
          "userId": 2,
          "userNickname": "西湖旅人",
          "userAvatar": "http://example.com/avatars/user2.jpg",
          "views": 10,
          "favorites": 5,
          "likes": 8,
          "liked": false,
          "favorited": true,
          "isLike": false,
          "isCollect": true,
          "createdAt": "2025-03-30T10:15:30",
          "updatedAt": "2025-03-30T10:15:30"
        },
        // 更多游记...
      ],
      // 分页信息...
    }
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 17. 获取用户收藏的游记数量

**接口说明**：获取当前登录用户收藏的游记总数

- **URL**: `/api/favorites/user/count`
- **方法**: `GET`

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": 23  // 收藏总数
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "未登录",
    "data": null
  }
  ```

### 18. 获取指定用户收藏的游记列表

**接口说明**：获取指定用户收藏的所有游记

- **URL**: `/api/favorites/user/{userId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | params | String | 否 | JSON格式的参数包装，可包含上述所有参数 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "content": "今天去了西湖，景色真美！",
          "image": "http://example.com/images/westlake.jpg",
          "userId": 2,
          "userNickname": "西湖旅人",
          "userAvatar": "http://example.com/avatars/user2.jpg",
          "views": 10,
          "favorites": 5,
          "likes": 8,
          "liked": false,
          "favorited": true,
          "isLike": false,
          "isCollect": true,
          "createdAt": "2025-03-30T10:15:30",
          "updatedAt": "2025-03-30T10:15:30"
        },
        // 更多游记...
      ],
      // 分页信息...
    }
  }
  ```
- **参数错误响应**:
  ```json
  {
    "code": 400,
    "message": "缺少用户ID",
    "data": null
  }
  ```

## 评论API

本节描述游记评论相关的API接口。所有接口都需要用户认证，请在请求头中添加JWT令牌。

### 1. 创建评论

**接口说明**：创建新的评论或回复

- **URL**: `/api/comments`
- **方法**: `POST`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **请求体**:
  ```json
  {
    "travelId": 1,
    "userId": 1,
    "parentId": null,  // 如果是回复，则填写父评论ID
    "content": "这是一条评论"
  }
  ```
- **参数说明**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |
  | userId | Long | 是 | 评论用户ID |
  | parentId | Long | 否 | 父评论ID，用于回复功能 |
  | content | String | 是 | 评论内容，最大500字符 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "评论创建成功",
    "data": {
      "id": 1,
      "travelId": 1,
      "userId": 1,
      "parentId": null,
      "content": "这是一条评论",
      "likes": 0,
      "createTime": "2025-03-30 10:15:30",
      "updateTime": "2025-03-30 10:15:30",
      "userNickname": "旅行者",
      "userAvatar": "http://example.com/avatars/user1.jpg",
      "parentUserNickname": null,
      "parentUserAvatar": null
    }
  }
  ```

### 2. 获取游记评论列表

**接口说明**：获取指定游记的评论列表

- **URL**: `/api/comments/travel/{travelId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | currentUserId | Long | 否 | 当前用户ID，用于获取点赞状态 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "travelId": 1,
          "userId": 1,
          "parentId": null,
          "content": "这是一条评论",
          "likes": 5,
          "createTime": "2025-03-30 10:15:30",
          "updateTime": "2025-03-30 10:15:30",
          "userNickname": "旅行者",
          "userAvatar": "http://example.com/avatars/user1.jpg",
          "parentUserNickname": null,
          "parentUserAvatar": null,
          "isLiked": true
        },
        // 更多评论...
      ],
      "pageable": {
        "sort": {
          "sorted": true,
          "unsorted": false,
          "empty": false
        },
        "pageNumber": 0,
        "pageSize": 10,
        "offset": 0,
        "paged": true,
        "unpaged": false
      },
      "totalElements": 50,
      "totalPages": 5,
      "last": false,
      "first": true,
      "sort": {
        "sorted": true,
        "unsorted": false,
        "empty": false
      },
      "numberOfElements": 10,
      "size": 10,
      "number": 0,
      "empty": false
    }
  }
  ```

### 3. 获取评论回复列表

**接口说明**：获取指定评论的回复列表

- **URL**: `/api/comments/{commentId}/replies`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | commentId | Long | 是 | 评论ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | currentUserId | Long | 否 | 当前用户ID，用于获取点赞状态 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 2,
          "travelId": 1,
          "userId": 2,
          "parentId": 1,
          "content": "这是一条回复",
          "likes": 3,
          "createTime": "2025-03-30 10:20:30",
          "updateTime": "2025-03-30 10:20:30",
          "userNickname": "评论者",
          "userAvatar": "http://example.com/avatars/user2.jpg",
          "parentUserNickname": "旅行者",
          "parentUserAvatar": "http://example.com/avatars/user1.jpg",
          "isLiked": false
        },
        // 更多回复...
      ],
      // 分页信息...同上
    }
  }
  ```

### 4. 获取用户评论列表

**接口说明**：获取指定用户的所有评论

- **URL**: `/api/comments/user/{userId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认10 |
  | currentUserId | Long | 否 | 当前用户ID，用于获取点赞状态 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "travelId": 1,
          "userId": 1,
          "parentId": null,
          "content": "这是一条评论",
          "likes": 5,
          "createTime": "2025-03-30 10:15:30",
          "updateTime": "2025-03-30 10:15:30",
          "userNickname": "旅行者",
          "userAvatar": "http://example.com/avatars/user1.jpg",
          "parentUserNickname": null,
          "parentUserAvatar": null,
          "isLiked": true
        },
        // 更多评论...
      ],
      // 分页信息...同上
    }
  }
  ```

### 5. 删除评论

**接口说明**：删除指定的评论（仅评论作者可删除）

- **URL**: `/api/comments/{commentId}`
- **方法**: `DELETE`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | commentId | Long | 是 | 评论ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "评论删除成功",
    "data": null
  }
  ```

### 6. 点赞评论

**接口说明**：给评论点赞

- **URL**: `/api/comments/{commentId}/like`
- **方法**: `POST`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | commentId | Long | 是 | 评论ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "点赞成功",
    "data": null
  }
  ```

### 7. 取消点赞评论

**接口说明**：取消评论的点赞

- **URL**: `/api/comments/{commentId}/like`
- **方法**: `DELETE`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | commentId | Long | 是 | 评论ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "取消点赞成功",
    "data": null
  }
  ```

### 8. 获取游记评论总数

**接口说明**：获取指定游记的评论总数

- **URL**: `/api/comments/travel/{travelId}/count`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Long | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": 50  // 评论总数
  }
  ```

### 9. 获取评论回复总数

**接口说明**：获取指定评论的回复总数

- **URL**: `/api/comments/{commentId}/replies/count`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | commentId | Long | 是 | 评论ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": 10  // 回复总数
  }
  ```

## 数据模型

### CommentDTO

| 字段名 | 类型 | 说明 |
|-------|------|------|
| id | Long | 评论ID |
| travelId | Long | 游记ID |
| userId | Long | 评论用户ID |
| parentId | Long | 父评论ID，用于回复功能 |
| content | String | 评论内容，最大500字符 |
| likes | Integer | 点赞数 |
| createTime | String | 创建时间，格式：yyyy-MM-dd HH:mm:ss |
| updateTime | String | 更新时间，格式：yyyy-MM-dd HH:mm:ss |
| userNickname | String | 评论者昵称 |
| userAvatar | String | 评论者头像URL |
| parentUserNickname | String | 父评论用户昵称（如果是回复） |
| parentUserAvatar | String | 父评论用户头像URL（如果是回复） |
| isLiked | Boolean | 当前用户是否已点赞该评论 |

## 行程计划API

本节描述用户行程计划相关的API接口。所有接口都需要用户认证，请在请求头中添加JWT令牌。

### 1. 新增行程计划

**接口说明**：创建新的用户行程计划

- **URL**: `/travel-plans`
- **方法**: `POST`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **请求体**:
  ```json
  {
    "userId": 1,
    "planName": "杭州三日游",
    "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇"
  }
  ```
- **参数说明**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID |
  | planName | String | 是 | 行程计划名称 |
  | travelPlan | String | 是 | 行程计划内容 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "行程计划创建成功",
    "data": {
      "id": 1,
      "userId": 1,
      "planName": "杭州三日游",
      "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇"
    }
  }
  ```

- **错误响应**:
  - 用户不存在:
    ```json
    {
      "code": 404,
      "message": "用户不存在: 1",
      "data": null
    }
    ```
  - 无权限操作:
    ```json
    {
      "code": 403,
      "message": "无权操作其他用户的行程计划",
      "data": null
    }
    ```

### 2. 修改行程计划

**接口说明**：修改指定ID的行程计划

- **URL**: `/travel-plans/{id}`
- **方法**: `PUT`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **请求体**:
  ```json
  {
    "userId": 1,
    "planName": "杭州四日游",
    "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇\n第四天：南京"
  }
  ```
- **参数说明**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID，必须与路径参数一致 |
  | planName | String | 是 | 行程计划名称 |
  | travelPlan | String | 是 | 行程计划内容 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "行程计划修改成功",
    "data": {
      "id": 1,
      "userId": 1,
      "planName": "杭州四日游",
      "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇\n第四天：南京"
    }
  }
  ```

- **错误响应**:
  - 行程计划不存在:
    ```json
    {
      "code": 404,
      "message": "行程计划不存在或不属于该用户: id=1, userId=1",
      "data": null
    }
    ```
  - 无权限操作:
    ```json
    {
      "code": 403,
      "message": "无权修改其他用户的行程计划",
      "data": null
    }
    ```

### 3. 获取用户所有行程计划

**接口说明**：获取指定用户的所有行程计划

- **URL**: `/travel-plans/user/{userId}`
- **方法**: `GET`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "userId": 1,
        "planName": "杭州三日游",
        "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇"
      },
      {
        "id": 2,
        "userId": 1,
        "planName": "北京四日游",
        "travelPlan": "第一天：故宫\n第二天：长城\n第三天：颐和园\n第四天：天坛"
      }
    ]
  }
  ```

- **错误响应**:
  - 用户不存在:
    ```json
    {
      "code": 404,
      "message": "用户不存在: 1",
      "data": null
    }
    ```
  - 无权限查看:
    ```json
    {
      "code": 403,
      "message": "无权查看其他用户的行程计划",
      "data": null
    }
    ```

### 4. 获取行程计划详情

**接口说明**：获取指定ID的行程计划详情

- **URL**: `/travel-plans/{id}`
- **方法**: `GET`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | id | Long | 是 | 行程计划ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "userId": 1,
      "planName": "杭州三日游",
      "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇"
    }
  }
  ```

- **错误响应**:
  - 行程计划不存在:
    ```json
    {
      "code": 404,
      "message": "行程计划不存在或不属于该用户: id=1, userId=1",
      "data": null
    }
    ```
  - 无权限查看:
    ```json
    {
      "code": 403,
      "message": "无权查看其他用户的行程计划",
      "data": null
    }
    ```

### 5. 删除行程计划

**接口说明**：删除指定ID的行程计划

- **URL**: `/travel-plans/{id}`
- **方法**: `DELETE`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | id | Long | 是 | 行程计划ID |

- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Long | 是 | 用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "行程计划删除成功",
    "data": null
  }
  ```

- **错误响应**:
  - 行程计划不存在:
    ```json
    {
      "code": 404,
      "message": "行程计划不存在或不属于该用户",
      "data": null
    }
    ```
  - 无权限操作:
    ```json
    {
      "code": 403,
      "message": "无权删除其他用户的行程计划",
      "data": null
    }
    ```

##### TravelRouteDataDTO

| 字段名 | 类型 | 说明 |
|-------|------|------|
| id | Integer | 路线数据ID |
| city | String | 城市名称 |
| dateRange | String | 日期范围 |
| title | String | 路线标题 |
| timestamp | Long | 时间戳 |
| attractions | List<String> | 景点列表，前端传入和返回都是数组 |
| travelPlanId | Long | 关联的行程计划ID |

## 旅游路线api

### 1. 创建路线数据

**接口说明**：创建新的路线数据

- **URL**: `/api/route-data`
- **方法**: `POST`
- **认证要求**: 需要JWT令牌认证
- **请求体**:
  ```json
  {
    "city": "杭州",
    "dateRange": "2025-06-01 至 2025-06-03",
    "title": "杭州三日游",
    "timestamp": 1717027200000,
    "attractions": ["西湖", "千岛湖", "灵隐寺"],
    "travelPlanId": 1
  }
  ```
- **参数说明**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | city | String | 是 | 城市名称 |
  | dateRange | String | 是 | 日期范围 |
  | title | String | 是 | 路线标题 |
  | timestamp | Long | 否 | 时间戳 |
  | attractions | Array | 是 | 景点列表 |
  | travelPlanId | Long | 是 | 关联的行程计划ID |

- **成功响应**:
  ```json
  {
    "code": 201,
    "message": "路线数据创建成功",
    "data": {
      "id": 1,
      "city": "杭州",
      "dateRange": "2025-06-01 至 2025-06-03",
      "title": "杭州三日游",
      "timestamp": 1717027200000,
      "attractions": ["西湖", "千岛湖", "灵隐寺"],
      "travelPlanId": 1
    }
  }
  ```

### 2. 更新路线数据

**接口说明**：更新已存在的路线数据

- **URL**: `/api/route-data/{id}`
- **方法**: `PUT`
- **认证要求**: 需要JWT令牌认证
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | id | Integer | 是 | 路线数据ID |

- **请求体**:
  ```json
  {
    "city": "杭州",
    "dateRange": "2025-06-01 至 2025-06-05",
    "title": "杭州五日游",
    "timestamp": 1717027200000,
    "attractions": ["西湖", "千岛湖", "灵隐寺", "宋城", "西溪湿地"],
    "travelPlanId": 1
  }
  ```

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "路线数据更新成功",
    "data": {
      "id": 1,
      "city": "杭州",
      "dateRange": "2025-06-01 至 2025-06-05",
      "title": "杭州五日游",
      "timestamp": 1717027200000,
      "attractions": ["西湖", "千岛湖", "灵隐寺", "宋城", "西溪湿地"],
      "travelPlanId": 1
    }
  }
  ```

### 3. 获取单个路线数据

**接口说明**：获取指定ID的路线数据详情

- **URL**: `/api/route-data/{id}`
- **方法**: `GET`
- **认证要求**: 需要JWT令牌认证
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | id | Integer | 是 | 路线数据ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "city": "杭州",
      "dateRange": "2025-06-01 至 2025-06-05",
      "title": "杭州五日游",
      "timestamp": 1717027200000,
      "attractions": ["西湖", "千岛湖", "灵隐寺", "宋城", "西溪湿地"],
      "travelPlanId": 1
    }
  }
  ```

### 4. 删除路线数据

**接口说明**：删除指定ID的路线数据

- **URL**: `/api/route-data/{id}`
- **方法**: `DELETE`
- **认证要求**: 需要JWT令牌认证
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | id | Integer | 是 | 路线数据ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "路线数据删除成功",
    "data": null
  }
  ```

### 5. 获取指定行程计划的路线数据

**接口说明**：获取指定行程计划ID下的所有路线数据

- **URL**: `/api/route-data/plan/{travelPlanId}`
- **方法**: `GET`
- **认证要求**: 需要JWT令牌认证
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelPlanId | Long | 是 | 行程计划ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "city": "杭州",
        "dateRange": "2025-06-01 至 2025-06-03",
        "title": "杭州三日游",
        "timestamp": 1717027200000,
        "attractions": ["西湖", "千岛湖", "灵隐寺"],
        "travelPlanId": 1
      },
      {
        "id": 2,
        "city": "上海",
        "dateRange": "2025-06-05 至 2025-06-07",
        "title": "上海三日游",
        "timestamp": 1717200000000,
        "attractions": ["外滩", "豫园", "迪士尼"],
        "travelPlanId": 1
      }
    ]
  }

## 数据模型

### TravelPlanDTO

| 字段名 | 类型 | 说明 |
|-------|------|------|
| id | Long | 行程计划ID |
| userId | Long | 用户ID |
| planName | String | 行程计划名称 |
| travelPlan | String | 行程计划内容 |

## 点赞和收藏API

下面提供更详细的点赞和收藏API使用说明和示例。

### 点赞API使用示例

#### 1. 点赞游记

**请求示例**:
```bash
# 使用curl发送请求
curl -X POST "http://your-domain.com/api/likes/travel/42" \
     -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token"

# 使用前端JavaScript发送请求
fetch('http://your-domain.com/api/likes/travel/42', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token'
  }
})
.then(response => response.json())
.then(data => console.log(data));
```

#### 2. 获取用户点赞的游记列表

**请求示例**:
```bash
# 使用标准URL参数方式
curl -X GET "http://your-domain.com/api/likes/user?page=0&size=10" \
     -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token"

# 使用JSON参数包装方式
curl -X GET "http://your-domain.com/api/likes/user?params={\"page\":0,\"size\":10}" \
     -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token"
```

### 收藏API使用示例

#### 1. 收藏游记

**请求示例**:
```bash
# 使用curl发送请求
curl -X POST "http://your-domain.com/api/favorites/travel/42" \
     -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token"

# 使用前端JavaScript发送请求
fetch('http://your-domain.com/api/favorites/travel/42', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token'
  }
})
.then(response => response.json())
.then(data => console.log(data));
```

#### 2. 获取用户收藏的游记列表

**请求示例**:
```bash
# 使用标准URL参数方式
curl -X GET "http://your-domain.com/api/favorites/user?page=0&size=10" \
     -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token"

# 使用JSON参数包装方式
curl -X GET "http://your-domain.com/api/favorites/user?params={\"page\":0,\"size\":10}" \
     -H "Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token"
```

## 用户关注API

本节描述用户关注相关的API接口。所有接口都需要用户认证，请在请求头中添加JWT令牌。

### 1. 关注用户

**接口说明**：关注指定的用户

- **URL**: `/api/users/follow/{userId}`
- **方法**: `POST`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Integer | 是 | 被关注用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "关注成功",
    "data": true
  }
  ```
- **已关注响应**:
  ```json
  {
    "code": 200,
    "message": "关注成功",
    "data": false
  }
  ```
- **错误响应**:
  - 不能关注自己:
    ```json
    {
      "code": 400,
      "message": "不能关注自己",
      "data": null
    }
    ```
  - 用户不存在:
    ```json
    {
      "code": 404,
      "message": "关注者不存在",
      "data": null
    }
    ```
  - 未登录:
    ```json
    {
      "code": 401,
      "message": "用户未登录",
      "data": null
    }
    ```

### 2. 取消关注

**接口说明**：取消关注指定的用户

- **URL**: `/api/users/follow/{userId}`
- **方法**: `DELETE`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Integer | 是 | 被关注用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "取消关注成功",
    "data": true
  }
  ```
- **未关注响应**:
  ```json
  {
    "code": 200,
    "message": "取消关注成功",
    "data": false
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "用户未登录",
    "data": null
  }
  ```

### 3. 检查关注状态

**接口说明**：检查当前用户是否已关注指定用户

- **URL**: `/api/users/follow/check/{userId}`
- **方法**: `GET`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Integer | 是 | 被关注用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": true  // true表示已关注，false表示未关注
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "用户未登录",
    "data": null
  }
  ```

### 4. 获取关注列表

**接口说明**：获取指定用户的关注列表

- **URL**: `/api/users/follow/following/{userId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Integer | 是 | 用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 2,
        "username": "user2",
        "nickname": "西湖旅人",
        "avatar": "http://example.com/avatars/user2.jpg",
        "bio": "热爱旅行的摄影师",
        "postCount": 15,
        "followersCount": 120,
        "followingCount": 45,
        "isFollowing": true
      },
      // 更多关注用户...
    ]
  }
  ```

### 5. 获取粉丝列表

**接口说明**：获取指定用户的粉丝列表

- **URL**: `/api/users/follow/followers/{userId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Integer | 是 | 用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 3,
        "username": "user3",
        "nickname": "北京观光客",
        "avatar": "http://example.com/avatars/user3.jpg",
        "bio": "旅行爱好者",
        "postCount": 8,
        "followersCount": 50,
        "followingCount": 20,
        "isFollowing": false
      },
      // 更多粉丝用户...
    ]
  }
  ```

### 6. 获取关注和粉丝数量

**接口说明**：获取指定用户的关注和粉丝数量

- **URL**: `/api/users/follow/counts/{userId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | userId | Integer | 是 | 用户ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "following": 45,
      "followers": 120
    }
  }
  ```

## 游记标签API

本节描述游记标签相关的API接口。

### 1. 获取热门标签

**接口说明**：获取热门标签列表，按使用次数排序

- **URL**: `/api/tags`
- **方法**: `GET`
- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认20 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "name": "西湖",
          "count": 120,
          "createdAt": "2025-03-30T10:15:30"
        },
        {
          "id": 2,
          "name": "故宫",
          "count": 85,
          "createdAt": "2025-03-30T10:18:20"
        },
        // 更多标签...
      ],
      // 分页信息...
    }
  }
  ```

### 2. 搜索标签

**接口说明**：根据关键词搜索标签

- **URL**: `/api/tags/search`
- **方法**: `GET`
- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | keyword | String | 是 | 搜索关键词 |
  | page | Integer | 否 | 页码，默认0 |
  | size | Integer | 否 | 每页数量，默认20 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "content": [
        {
          "id": 1,
          "name": "西湖",
          "count": 120,
          "createdAt": "2025-03-30T10:15:30"
        },
        // 更多标签...
      ],
      // 分页信息...
    }
  }
  ```

### 3. 创建标签

**接口说明**：创建新标签

- **URL**: `/api/tags`
- **方法**: `POST`
- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | name | String | 是 | 标签名称 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 10,
      "name": "长城",
      "count": 0,
      "createdAt": "2025-04-10T14:30:20"
    }
  }
  ```
- **错误响应**:
  - 标签名为空:
    ```json
    {
      "code": 400,
      "message": "标签名不能为空",
      "data": null
    }
    ```

### 4. 获取游记标签

**接口说明**：获取指定游记的所有标签

- **URL**: `/api/tags/travel/{travelId}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Integer | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "name": "西湖",
        "count": 120,
        "createdAt": "2025-03-30T10:15:30"
      },
      {
        "id": 5,
        "name": "杭州",
        "count": 60,
        "createdAt": "2025-03-30T11:20:45"
      },
      // 更多标签...
    ]
  }
  ```

### 5. 添加游记标签

**接口说明**：为指定游记添加标签

- **URL**: `/api/tags/travel/{travelId}`
- **方法**: `POST`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Integer | 是 | 游记ID |

- **请求体**:
  ```json
  ["西湖", "杭州", "旅行"]
  ```

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "name": "西湖",
        "count": 121,
        "createdAt": "2025-03-30T10:15:30"
      },
      {
        "id": 5,
        "name": "杭州",
        "count": 61,
        "createdAt": "2025-03-30T11:20:45"
      },
      {
        "id": 10,
        "name": "旅行",
        "count": 45,
        "createdAt": "2025-03-30T12:30:15"
      }
    ]
  }
  ```
- **错误响应**:
  - 游记不存在:
    ```json
    {
      "code": 404,
      "message": "游记不存在",
      "data": null
    }
    ```
  - 未登录:
    ```json
    {
      "code": 401,
      "message": "用户未登录",
      "data": null
    }
    ```

### 6. 删除游记标签

**接口说明**：删除指定游记的标签

- **URL**: `/api/tags/travel/{travelId}/{tagId}`
- **方法**: `DELETE`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Integer | 是 | 游记ID |
  | tagId | Long | 是 | 标签ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "删除成功",
    "data": true
  }
  ```
- **标签未关联响应**:
  ```json
  {
    "code": 200,
    "message": "删除成功",
    "data": false
  }
  ```
- **未登录响应**:
  ```json
  {
    "code": 401,
    "message": "用户未登录",
    "data": null
  }
  ```

### 7. 解析内容中的标签

**接口说明**：从文本内容中解析#标签#格式的标签

- **URL**: `/api/tags/parse`
- **方法**: `POST`
- **查询参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | content | String | 是 | 待解析的文本内容 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": ["西湖", "杭州", "美食"]
  }
  ```

## 分享服务API

本节描述游记和行程计划分享相关的API接口。所有写操作接口都需要用户认证，请在请求头中添加JWT令牌。

### 1. 分享游记

**接口说明**：分享游记，生成分享码

- **URL**: `/api/share/travel/{travelId}`
- **方法**: `POST`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Integer | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "分享成功",
    "data": {
      "id": 1,
      "title": "杭州之旅",
      "content": "今天去了西湖，景色真美！",
      "image": "http://example.com/images/westlake.jpg",
      "userId": 1,
      "userNickname": "旅行者",
      "userAvatar": "http://example.com/avatars/user1.jpg",
      "views": 10,
      "favorites": 5,
      "likes": 8,
      "shared": true,
      "shareCode": "ABCD1234",
      "tags": ["西湖", "杭州"],
      "isLike": true,
      "isCollect": false,
      "createdAt": "2025-03-30T10:15:30",
      "updatedAt": "2025-03-30T10:15:30"
    }
  }
  ```
- **错误响应**:
  - 游记不存在:
    ```json
    {
      "code": 404,
      "message": "游记不存在",
      "data": null
    }
    ```
  - 无权操作:
    ```json
    {
      "code": 403,
      "message": "无权操作他人游记",
      "data": null
    }
    ```
  - 未登录:
    ```json
    {
      "code": 401,
      "message": "用户未登录",
      "data": null
    }
    ```

### 2. 取消分享游记

**接口说明**：取消游记分享

- **URL**: `/api/share/travel/{travelId}`
- **方法**: `DELETE`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | travelId | Integer | 是 | 游记ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "取消分享成功",
    "data": {
      "id": 1,
      "title": "杭州之旅",
      "content": "今天去了西湖，景色真美！",
      "image": "http://example.com/images/westlake.jpg",
      "userId": 1,
      "userNickname": "旅行者",
      "userAvatar": "http://example.com/avatars/user1.jpg",
      "views": 10,
      "favorites": 5,
      "likes": 8,
      "shared": false,
      "shareCode": null,
      "tags": ["西湖", "杭州"],
      "isLike": true,
      "isCollect": false,
      "createdAt": "2025-03-30T10:15:30",
      "updatedAt": "2025-03-30T10:15:30"
    }
  }
  ```
- **错误响应**: 同上

### 3. 通过分享码获取游记

**接口说明**：通过分享码访问游记

- **URL**: `/api/share/travel/code/{shareCode}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | shareCode | String | 是 | 分享码 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "title": "杭州之旅",
      "content": "今天去了西湖，景色真美！",
      "image": "http://example.com/images/westlake.jpg",
      "userId": 1,
      "userNickname": "旅行者",
      "userAvatar": "http://example.com/avatars/user1.jpg",
      "views": 11,
      "favorites": 5,
      "likes": 8,
      "shared": true,
      "shareCode": "ABCD1234",
      "tags": ["西湖", "杭州"],
      "isLike": false,
      "isCollect": false,
      "createdAt": "2025-03-30T10:15:30",
      "updatedAt": "2025-03-30T10:15:30"
    }
  }
  ```
- **错误响应**:
  - 分享不存在:
    ```json
    {
      "code": 404,
      "message": "分享不存在或已失效",
      "data": null
    }
    ```

### 4. 分享行程计划

**接口说明**：分享行程计划，生成分享码

- **URL**: `/api/share/plan/{planId}`
- **方法**: `POST`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | planId | Long | 是 | 行程计划ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "分享成功",
    "data": {
      "id": 1,
      "userId": 1,
      "planName": "杭州三日游",
      "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇",
      "shared": true,
      "shareCode": "EFGH5678"
    }
  }
  ```
- **错误响应**:
  - 行程计划不存在:
    ```json
    {
      "code": 404,
      "message": "行程计划不存在",
      "data": null
    }
    ```
  - 无权操作:
    ```json
    {
      "code": 403,
      "message": "无权操作他人行程计划",
      "data": null
    }
    ```
  - 未登录:
    ```json
    {
      "code": 401,
      "message": "用户未登录",
      "data": null
    }
    ```

### 5. 取消分享行程计划

**接口说明**：取消行程计划分享

- **URL**: `/api/share/plan/{planId}`
- **方法**: `DELETE`
- **认证要求**: 需要JWT令牌认证
- **请求头**:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxIiwiaWF0IjoxNjE2MjM5MDIyLCJleHAiOjE2MTYyNDI2MjJ9.example_token
  ```
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | planId | Long | 是 | 行程计划ID |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "取消分享成功",
    "data": {
      "id": 1,
      "userId": 1,
      "planName": "杭州三日游",
      "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇",
      "shared": false,
      "shareCode": null
    }
  }
  ```
- **错误响应**: 同上

### 6. 通过分享码获取行程计划

**接口说明**：通过分享码访问行程计划

- **URL**: `/api/share/plan/code/{shareCode}`
- **方法**: `GET`
- **路径参数**:
  | 参数名 | 类型 | 必填 | 说明 |
  |-------|------|------|------|
  | shareCode | String | 是 | 分享码 |

- **成功响应**:
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "userId": 1,
      "planName": "杭州三日游",
      "travelPlan": "第一天：杭州西湖\n第二天：千岛湖\n第三天：乌镇",
      "shared": true,
      "shareCode": "EFGH5678"
    }
  }
  ```
- **错误响应**:
  - 分享不存在:
    ```json
    {
      "code": 404,
      "message": "分享不存在或已失效",
      "data": null
    }
    ```

## 变更历史

| 日期 | 版本 | 说明 |
|------|------|------|
| 2025-05-01 | 1.3.0 | 添加用户关注、游记标签和分享功能API文档 |
| 2025-04-07 | 1.2.0 | 添加最佳实践与常见问题解决方案，完善点赞和收藏API文档 |
| 2025-04-06 | 1.1.0 | 增加isLike和isCollect字段说明，添加行程计划API文档 |
| 2025-04-01 | 1.0.0 | 初始API文档发布 |

