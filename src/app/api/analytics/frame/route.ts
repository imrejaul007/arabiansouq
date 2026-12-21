// Keep vendor scripts off checkout, account and order documents, including their URLs.
import { destinations } from "@/lib/pixels";
export const dynamic = "force-dynamic";
export async function GET() {
  return new Response(
    `<!doctype html><meta name="referrer" content="no-referrer"><title>Measurement</title><script>
 const {meta,ga,gtm}=${JSON.stringify(await destinations())};
 function load(src){const s=document.createElement('script');s.async=true;s.src=src;document.head.append(s)}
 window.dataLayer=[];
 function gtag(){dataLayer.push(arguments)}
 let initialized=false;function init(client){
 if(meta){
 const f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments)};
 window._fbq=f;f.queue=[];f.loaded=true;f.version='2.0';f.push=f;
 f('set','autoConfig',false,meta);f('init',meta);load('https://connect.facebook.net/en_US/fbevents.js')
 }
 if(ga){gtag('js',new Date());gtag('config',ga,{send_page_view:false,client_id:client,cookie_update:false});load('https://www.googletagmanager.com/gtag/js?id='+ga)}
 if(gtm){dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});load('https://www.googletagmanager.com/gtm.js?id='+gtm)}
 }
 addEventListener('message',({origin,source,data:d})=>{
 if(parent===window||origin!==new URL(location.href).origin||source!==parent||d?.kind!=='store')return; if(!initialized){initialized=true;init(d.client)}
 const {event,id,page,product,control,destination,items,value,transaction_id,campaign,source:channel}=d;
 const commerce={items,...(value!==undefined?{value,currency:'AED'}:{}),transaction_id};
 const params={page_location:location.origin+page,page_referrer:'',store_page:page,product,control,destination,event_id:id,campaign_name:campaign,campaign_source:channel};
 if(gtm){dataLayer.push({ecommerce:null});dataLayer.push({event:'store_'+event,...params,ecommerce:commerce})}
 if(ga)gtag('event',event,{...params,...commerce,send_to:ga});
 if(meta){
 const name=({page_view:'PageView',view_item:'ViewContent',add_to_cart:'AddToCart',add_to_wishlist:'AddToWishlist',begin_checkout:'InitiateCheckout',purchase:'Purchase',generate_lead:'Lead',search:'Search',whatsapp:'Contact',phone:'Contact',email:'Contact'})[event];
 fbq(name?'track':'trackCustom',name||event,{...params,action:event,value,currency:value===undefined?undefined:'AED',content_type:'product',content_ids:items.map(i=>i.item_id),contents:items.map(i=>({id:i.item_id,quantity:i.quantity,item_price:i.price}))},{eventID:id})
 }
 });
 </script>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex",
        "Referrer-Policy": "no-referrer",
      },
    },
  );
}
