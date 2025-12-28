import fs from 'fs/promises'
export async function convertMessages(messages:{role:string;content:string;imagePath?:string}[]){

  const convertedMessages = []
  for (const message of messages){
    let convertedContent: string | any[]
    if(message.imagePath){
      const imageBuffer = await fs.readFile(message.imagePath)
      convertedContent = [
        {
          type: "text",
          text: message.content || ""
        },
        {
          type: 'image_url',
          image_url: {
            url: imageBuffer.toString('utf-8')
          }
        }
      ]
    }else{
      convertedContent = message.content
    }
    const {imagePath,...messageWithoutImagePath} = message
    convertedMessages.push({
      ...messageWithoutImagePath,
      content: convertedContent
    })
  }
  return convertedMessages

}