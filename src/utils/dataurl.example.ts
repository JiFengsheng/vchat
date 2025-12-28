import { Base64Utils } from './base64';

// 示例：处理 Data URL
function dataUrlExample() {
  console.log('=== Data URL 处理示例 ===\n');
  
  // 示例 Data URL (来自 FireReader 的图片数据)
  const dataUrl = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD';
  
  console.log('原始 Data URL:', dataUrl);
  
  // 1. 提取 Base64 部分
  try {
    const base64Data = Base64Utils.extractBase64FromDataUrl(dataUrl);
    console.log('\n提取的 Base64 数据:', base64Data);
  } catch (error) {
    console.error('提取 Base64 数据失败:', error);
  }
  
  // 2. 将 Data URL 转换为二进制数据
  try {
    const binaryData = Base64Utils.dataUrlToBinary(dataUrl);
    console.log('\n二进制数据类型:', binaryData.constructor.name);
    console.log('二进制数据大小:', 'length' in binaryData ? (binaryData as any).length : (binaryData as ArrayBuffer).byteLength, '字节');
    
    // 3. 如果需要，可以将二进制数据保存到文件或进行其他处理
    console.log('成功将 Data URL 转换为二进制数据');
  } catch (error) {
    console.error('转换二进制数据失败:', error);
  }
  
  // 4. 演示如何从二进制数据创建 Data URL
  try {
    const textData = '示例文本数据';
    const textBase64 = Base64Utils.encode(textData);
    const textDataUrl = `data:text/plain;base64,${textBase64}`;
    
    console.log('\n从文本创建的 Data URL:', textDataUrl);
    
    // 验证转换是否正确
    const restoredBinary = Base64Utils.dataUrlToBinary(textDataUrl);
    let restoredText: string;
    
    if (restoredBinary instanceof ArrayBuffer) {
      const uint8Array = new Uint8Array(restoredBinary);
      restoredText = '';
      for (let i = 0; i < uint8Array.length; i++) {
        restoredText += String.fromCharCode(uint8Array[i]);
      }
    } else {
      // Node.js 环境
      restoredText = (restoredBinary as Buffer).toString('utf8');
    }
    
    console.log('从 Data URL 还原的文本:', restoredText);
    console.log('文本还原是否成功:', textData === restoredText ? '✅ 是' : '❌ 否');
  } catch (error) {
    console.error('文本 Data URL 转换测试失败:', error);
  }
  
  // 5. 处理实际的图片 Data URL 示例
  console.log('\n=== 实际图片 Data URL 处理 ===');
  
  // 创建一个简单的图片 Data URL 进行演示
  const simpleImageData = new Uint8Array([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]); // PNG header
  const imageMimeType = 'image/png';
  const imageDataUrl = Base64Utils.binaryToDataUrl(simpleImageData, imageMimeType);
  
  console.log('生成的图片 Data URL (前100个字符):', imageDataUrl.substring(0, 100) + '...');
  
  // 验证图片 Data URL 转换
  try {
    const restoredImageBinary = Base64Utils.dataUrlToBinary(imageDataUrl);
    console.log('图片 Data URL 转换回二进制成功');
    
    // 检查数据是否一致
    let isSame = true;
    if (restoredImageBinary instanceof ArrayBuffer) {
      const restoredArray = new Uint8Array(restoredImageBinary);
      for (let i = 0; i < simpleImageData.length; i++) {
        if (restoredArray[i] !== simpleImageData[i]) {
          isSame = false;
          break;
        }
      }
    } else {
      // Node.js 环境
      const restoredBuffer = restoredImageBinary as Buffer;
      for (let i = 0; i < simpleImageData.length; i++) {
        if (restoredBuffer[i] !== simpleImageData[i]) {
          isSame = false;
          break;
        }
      }
    }
    
    console.log('图片数据还原是否一致:', isSame ? '✅ 是' : '❌ 否');
  } catch (error) {
    console.error('图片 Data URL 转换验证失败:', error);
  }
}

// 运行示例
dataUrlExample();
