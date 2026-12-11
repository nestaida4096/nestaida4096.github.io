(() => {
"use strict";
const container=document.getElementById("announcement-list");if(!container)return;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=s=>{const d=new Date(s);return Number.isNaN(d.getTime())?"":d.toLocaleDateString("ja-JP",{year:"numeric",month:"long",day:"numeric"})};
fetch("data/announcements.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("not found");return r.json()}).then(data=>{
 const now=Date.now(),items=(data.articles||[]).filter(a=>a.status==="published"&&(!a.publishAt||Date.parse(a.publishAt)<=now)&&(!a.expireAt||Date.parse(a.expireAt)>now)).sort((a,b)=>(b.publishAt||b.updatedAt||"").localeCompare(a.publishAt||a.updatedAt||""));
 if(!items.length){container.innerHTML='<p class="announcement-empty">現在、お知らせはありません。</p>';return}
 items.slice(0,8).forEach(a=>{const article=document.createElement("article");article.className="announcement-item";const link=document.createElement("a");link.className="announcement-link";link.href="announcement.html?id="+encodeURIComponent(a.id);const meta=document.createElement("div");meta.className="announcement-meta";const time=document.createElement("time");time.dateTime=a.publishAt||a.createdAt||"";time.textContent=date(a.publishAt||a.createdAt||a.updatedAt);const category=document.createElement("span");category.textContent=a.category||"お知らせ";meta.append(time,category);const title=document.createElement("h3");title.textContent=a.title;const summary=document.createElement("p");summary.textContent=a.summary||((a.body||"").replace(/[#>*`]/g,"").slice(0,150));const arrow=document.createElement("span");arrow.className="announcement-arrow";arrow.textContent="↗";link.append(meta,title,summary,arrow);article.append(link);container.append(article)})
}).catch(()=>{container.innerHTML='<p class="announcement-empty">お知らせを読み込めませんでした。</p>'});
})();