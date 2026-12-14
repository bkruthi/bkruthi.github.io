const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
if(portfolioContent.photo){const img=document.getElementById('hero-photo');img.src=portfolioContent.photo;img.hidden=false;document.getElementById('photo-placeholder').hidden=true;}
portfolioContent.projects.forEach((p,i)=>{const card=el('article','project-card');const top=el('div','project-top');top.append(el('span','project-type',p.type),el('span','project-index',String(i+1).padStart(2,'0')));card.append(top,el('h3','',p.title),el('p','',p.description));const bottom=el('div','project-bottom');bottom.append(el('span','project-tools',p.tools));const links=el('div','project-links');(p.links||[]).forEach(l=>{const a=el('a','',l.label||'View ↗');a.href=l.url;a.target='_blank';a.rel='noreferrer';links.append(a)});bottom.append(links);card.append(bottom);document.getElementById('project-grid').append(card)});
portfolioContent.experience.forEach(x=>{const row=el('article','timeline-item');row.append(el('div','timeline-date',x.date));const body=el('div');body.append(el('h3','',x.role),el('strong','',x.organisation),el('p','',x.description));row.append(body);document.getElementById('experience-list').append(row)});
portfolioContent.skills.forEach(s=>document.getElementById('skill-cloud').append(el('span','skill-chip',s)));
portfolioContent.achievements.forEach(a=>{const card=el('div','achievement');card.append(el('span','',a.label),el('strong','',a.title),el('span','',a.detail));document.getElementById('achievement-list').append(card)});
if(portfolioContent.certificate){const certificate=document.getElementById('achievement-certificate');certificate.src=portfolioContent.certificate.image;certificate.alt=portfolioContent.certificate.alt;}
portfolioContent.gallery.forEach(g=>{const tile=el('div','memory-tile');tile.append(el('b','',g.title),el('small','',g.note));if(g.image){const img=el('img');img.src=g.image;img.alt=g.title;tile.append(img)}document.getElementById('gallery').append(tile)});
const resumeLink=document.getElementById('resume-link');
if(portfolioContent.links.resume){resumeLink.href=portfolioContent.links.resume;resumeLink.target='_blank';resumeLink.rel='noreferrer';resumeLink.hidden=false;}
const emailLink=document.getElementById('email-link');
const mailtoLink=document.getElementById('mailto-link');
if(portfolioContent.links.email){
  const email=portfolioContent.links.email;
  emailLink.href=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  emailLink.target='_blank';
  emailLink.rel='noreferrer';
  emailLink.textContent='Drop me a note ↗';
  mailtoLink.href=`mailto:${email}`;
  mailtoLink.textContent=`Or use your email app: ${email}`;
  mailtoLink.hidden=false;
}else{
  emailLink.href='#';
  emailLink.textContent='Add your email in content.js';
}
[['LinkedIn ↗',portfolioContent.links.linkedin],['GitHub ↗',portfolioContent.links.github]].forEach(([label,url])=>{if(!url)return;const a=el('a','',label);a.href=url;a.target='_blank';a.rel='noreferrer';document.getElementById('social-links').append(a)});
