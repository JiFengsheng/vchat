import { Base64Utils } from './base64';

// 简单的测试用例
function runTests() {
  console.log('开始测试 Base64 工具...');

  // 测试基本字符串
  const testString = 'Hello, World!';
  const encoded = Base64Utils.encode(testString);
  const decoded = Base64Utils.decode(encoded);
  
  console.log('原始字符串:', testString);
  console.log('编码结果:', encoded);
  console.log('解码结果:', decoded);
  console.log('编码解码是否一致:', testString === decoded ? '✅ 通过' : '❌ 失败');
  
  // 测试中文字符串
  const chineseString = '你好，世界！';
  const encodedChinese = Base64Utils.encode(chineseString);
  const decodedChinese = Base64Utils.decode(encodedChinese);
  
  console.log('\n中文原始字符串:', chineseString);
  console.log('中文编码结果:', encodedChinese);
  console.log('中文解码结果:', decodedChinese);
  console.log('中文编码解码是否一致:', chineseString === decodedChinese ? '✅ 通过' : '❌ 失败');
  
  // 测试特殊字符
  const specialString = 'Special chars: @#$%^&*()_+-={}[]|\\:";\'<>?,./';
  const encodedSpecial = Base64Utils.encode(specialString);
  const decodedSpecial = Base64Utils.decode(encodedSpecial);
  
  console.log('\n特殊字符原始字符串:', specialString);
  console.log('特殊字符编码结果:', encodedSpecial);
  console.log('特殊字符解码结果:', decodedSpecial);
  console.log('特殊字符编码解码是否一致:', specialString === decodedSpecial ? '✅ 通过' : '❌ 失败');
  
  // 测试空字符串
  const emptyString = '';
  const encodedEmpty = Base64Utils.encode(emptyString);
  const decodedEmpty = Base64Utils.decode(encodedEmpty);
  
  console.log('\n空字符串原始字符串:', emptyString);
  console.log('空字符串编码结果:', encodedEmpty);
  console.log('空字符串解码结果:', decodedEmpty);
  console.log('空字符串编码解码是否一致:', emptyString === decodedEmpty ? '✅ 通过' : '❌ 失败');
  
  // 测试有效性检查
  console.log('\n有效性检查测试:');
  console.log('有效 Base64 检查 (SGVsbG8=):', Base64Utils.isValidBase64('SGVsbG8=') ? '✅ 通过' : '❌ 失败');
  console.log('无效 Base64 检查 (invalid):', !Base64Utils.isValidBase64('invalid') ? '✅ 通过' : '❌ 失败');
  console.log('有效 Base64 检查 (dGVzdCBzdHJpbmc=):', Base64Utils.isValidBase64('dGVzdCBzdHJpbmc=') ? '✅ 通过' : '❌ 失败');
  console.log('无效 Base64 检查 (with spaces):', !Base64Utils.isValidBase64('SGVs bG8=') ? '✅ 通过' : '❌ 失败');
  
  // 测试 Data URL 功能
  console.log('\nData URL 功能测试:');
  
  // 创建一个简单的二进制数据进行测试
  const testData = 'Hello, Data URL!';
  const testBase64 = Base64Utils.encode(testData);
  const testDataUrl = `data:text/plain;base64,${testBase64}`;
  
  console.log('测试 Data URL:', testDataUrl);
  
  // 提取 Base64 部分
  const extractedBase64 = Base64Utils.extractBase64FromDataUrl(testDataUrl);
  console.log('提取的 Base64:', extractedBase64);
  console.log('Base64 提取是否正确:', testBase64 === extractedBase64 ? '✅ 通过' : '❌ 失败');
  
  // 转换 Data URL 到二进制数据
  try {
    const binaryData = Base64Utils.dataUrlToBinary(testDataUrl);
    console.log('二进制数据类型:', binaryData.constructor.name);
    
    // 将二进制数据转回字符串进行验证
    let binaryString: string;
    if (binaryData instanceof ArrayBuffer) {
      const uint8Array = new Uint8Array(binaryData);
      binaryString = '';
      for (let i = 0; i < uint8Array.length; i++) {
        binaryString += String.fromCharCode(uint8Array[i]);
      }
    } else {
      // Node.js 环境
      binaryString = (binaryData as Buffer).toString('utf8');
    }
    
    console.log('从二进制数据还原的字符串:', binaryString);
    console.log('Data URL 转二进制再还原是否一致:', testData === binaryString ? '✅ 通过' : '❌ 失败');
  } catch (error) {
    console.error('Data URL 转二进制测试失败:', error);
  }
  
  // 测试将二进制数据转回 Data URL
  try {
    const originalText = 'Binary to Data URL test';
    const originalBuffer = typeof window !== 'undefined' 
      ? new TextEncoder().encode(originalText).buffer 
      : Buffer.from(originalText, 'utf8');
    
    const newDataUrl = Base64Utils.binaryToDataUrl(originalBuffer, 'text/plain');
    console.log('\n从二进制数据生成的 Data URL:', newDataUrl);
    
    // 验证生成的 Data URL 是否能正确还原数据
    const restoredBinary = Base64Utils.dataUrlToBinary(newDataUrl);
    let restoredString: string;
    
    if (restoredBinary instanceof ArrayBuffer) {
      const uint8Array = new Uint8Array(restoredBinary);
      restoredString = '';
      for (let i = 0; i < uint8Array.length; i++) {
        restoredString += String.fromCharCode(uint8Array[i]);
      }
    } else {
      // Node.js 环境
      restoredString = (restoredBinary as Buffer).toString('utf8');
    }
    
    console.log('从生成的 Data URL 还原的字符串:', restoredString);
    console.log('二进制转 Data URL 再还原是否一致:', originalText === restoredString ? '✅ 通过' : '❌ 失败');
  } catch (error) {
    console.error('二进制转 Data URL 测试失败:', error);
  }
  
  console.log('\n所有测试完成！');
}

// 运行测试
runTests();
