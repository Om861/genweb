const extractJson = async (text) => {//clean response should get through api response
    if (!text) {
        return
    }
    const cleaned = text.  //clean the response
         replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

        const firstBrace=cleaned.indexOf('{')
        const closeBrace=cleaned.lastIndexOf('}')
        if(firstBrace===-1 || closeBrace==-1)return null //means no response given by api
        const jsonString=cleaned.slice(firstBrace,closeBrace+1)//in betwwen response
        return JSON.parse(jsonString)//cleanned response extracted of response given by api//response parse in json format

}
export default extractJson