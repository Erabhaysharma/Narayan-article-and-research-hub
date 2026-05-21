const API = "http://localhost:5000/articles"

export const getArticles = async () => {
const res = await fetch(API)
return res.json()
}

export const createArticle = async (article) => {
const res = await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify(article)
})

return res.json()
}