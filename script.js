'use strict';
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');}
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.addEventListener('resize',()=>{if(innerWidth>760)closeMenu();});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!motion.matches){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>{e.classList.add('ready');obs.observe(e);});}
const up=document.querySelector('.backtop');
function scrollState(){if(up)up.hidden=scrollY<500;}
window.addEventListener('scroll',scrollState,{passive:true});scrollState();up?.addEventListener('click',()=>window.scrollTo({top:0,behavior:motion.matches?'auto':'smooth'}));
const filters=document.querySelectorAll('.filter'),projects=document.querySelectorAll('.project[data-category]');
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;projects.forEach(p=>{p.hidden=button.dataset.filter!=='all'&&p.dataset.category!==button.dataset.filter;if(!p.hidden){p.classList.add('visible');count++;}});const status=document.querySelector('#filter-status');if(status)status.textContent=count+' concept project'+(count===1?'':'s')+' shown';}));
const form=document.querySelector('#enquiry-form');
if(form){const service=new URLSearchParams(location.search).get('service');const select=form.elements.service;if(service&&Array.from(select.options).some(o=>o.value===service)){select.value=service;}form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const text=['NEXORA — PROJECT BRIEF','Name: '+data.get('name'),'Email: '+data.get('email'),'Company: '+(data.get('company')||'Not specified'),'Service: '+data.get('service'),'Timeline: '+data.get('timeline'),'Project details:',data.get('message')].join('\n');const blob=new Blob([text],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='Nexora-project-brief.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);const status=document.querySelector('#form-status');status.hidden=false;status.textContent='Your project brief is ready to download. No information has been sent; share the file with Nexora once contact details are configured.';});}
