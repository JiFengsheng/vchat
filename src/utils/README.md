# 工具函数说明

## Base64 工具

Base64 工具类提供了字符串与 Base64 编码之间的相互转换功能，以及处理 Data URL 的功能。

### 使用方法

```typescript
import { Base64Utils } from './utils/base64';

// 将字符串编码为 Base64
const encoded = Base64Utils.encode('Hello, World!');
console.log(encoded); // SGVsbG8sIFdvcmxkIQ==

// 将 Base64 解码为字符串
const decoded = Base64Utils.decode('SGVsbG8sIFdvcmxkIQ==');
console.log(decoded); // Hello, World!

// 检查字符串是否为有效的 Base64 编码
const isValid = Base64Utils.isValidBase64('SGVsbG8=');
console.log(isValid); // true

// 从 Data URL 提取 Base64 数据
const dataUrl = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD';
const base64Data = Base64Utils.extractBase64FromDataUrl(dataUrl);
console.log(base64Data); // /9j/4AAQSkZJRgABAgAAAQABAAD

// 将 Data URL 转换为二进制数据
const binaryData = Base64Utils.dataUrlToBinary(dataUrl);
console.log(binaryData); // ArrayBuffer 或 Buffer 对象

// 将二进制数据转换为 Data URL
const newBinaryData = new Uint8Array([72, 101, 108, 108, 111]); // "Hello" in ASCII
const newDataUrl = Base64Utils.binaryToDataUrl(newBinaryData, 'text/plain');
console.log(newDataUrl); // data:text/plain;base64,SGVsbG8=
```

### API

- `Base64Utils.encode(str: string): string` - 将字符串转换为 Base64 编码
- `Base64Utils.decode(base64Str: string): string` - 将 Base64 编码的字符串解码为原始字符串
- `Base64Utils.isValidBase64(str: string): boolean` - 检查字符串是否为有效的 Base64 编码
- `Base64Utils.extractBase64FromDataUrl(dataUrl: string): string` - 从 Data URL 中提取 Base64 编码部分
- `Base64Utils.dataUrlToBinary(dataUrl: string): ArrayBuffer | Buffer` - 将 Data URL 转换为二进制数据
- `Base64Utils.binaryToDataUrl(binaryData: ArrayBuffer | Buffer | Uint8Array, mimeType: string): string` - 将二进制数据转换为 Data URL

### 特性

- 支持浏览器和 Node.js 环境
- 正确处理 UTF-8 字符（如中文）
- 包含错误处理机制
- 提供 Base64 有效性验证
- 支持 Data URL 与二进制数据之间的转换
