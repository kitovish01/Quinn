import fetch from 'node-fetch'

export default async function handler(req, res){
  const token = process.env.NOTION_TOKEN
  const dbId = process.env.NOTION_DATABASE_ID
  if(!token || !dbId) return res.status(500).json({ error: 'Missing NOTION_TOKEN or NOTION_DATABASE_ID' })
  try{
    const response = await fetch(`https://api.notion.com/v1/databases/${dbId}/query`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}`, 'Notion-Version':'2022-06-28', 'Content-Type':'application/json' },
      body: JSON.stringify({ page_size: 100 })
    })
    const data = await response.json()
    const results = (data.results || []).map((page, idx)=>{
      const p = page.properties || {}
      const date = p['Date']?.date?.start ?? null
      const rating = p['Rating']?.number ?? 0
      const categories = (p['Categories']?.multi_select || []).map(s=> s.name)
      const description = (p['Description']?.rich_text || []).map(r=> r.plain_text).join('\n')
      let imgUrl = ''
      const img = p['Image']
      if(img?.files?.length) imgUrl = img.files[0]?.file?.url || img.files[0]?.external?.url || ''
      else if(img?.url) imgUrl = img.url
      return { id: page.id || idx, imgUrl, rating, categories, date, description }
    })
    res.status(200).json(results)
  }catch(err){
    res.status(500).json({ error: 'notion_fetch_failed', detail: String(err) })
  }
}
