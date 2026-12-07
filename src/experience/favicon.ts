/** O tema do ícone é o do navegador/SO, independentemente da preferência da aplicação. */
export function faviconPath(dark:boolean){return dark?'favicon-dark.svg':'favicon-light.svg'}
export function installFavicon(){
 const link=document.querySelector<HTMLLinkElement>('#browser-favicon');if(!link)return;
 const mq=matchMedia('(prefers-color-scheme: dark)');
 const update=()=>{link.href=import.meta.env.BASE_URL+faviconPath(mq.matches)};
 update();mq.addEventListener('change',update);
 return()=>mq.removeEventListener('change',update);
}
