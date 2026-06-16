module.exports=[16434,e=>{"use strict";var t=e.i(973),a=e.i(39210),r=e.i(13132),n=e.i(14579),l=e.i(47092),o=e.i(34740),i=e.i(77667),s=e.i(11979),u=e.i(54202),c=e.i(39093),d=e.i(95106),h=e.i(57255),f=e.i(96492),p=e.i(27930),_=e.i(24131),m=e.i(93695);e.i(20216);var g=e.i(84975),b=e.i(77234),v=e.i(6058),R=e.i(94775),w=e.i(50987),y=e.i(32628),C=e.i(18654);let E=`
  query GetSiteGlobals {
    globalSet(handle: "settings") {
      ... on GlobalSet_Settings {
        brand_name
        brand_mark
        brand_tagline
        brand_contact_email
        nav { label href }
        course_menu {
          ... on Set_CourseMenu_Group {
            label
            icon { value }
            hub_href
            links { label href meta }
          }
        }
        featured_eyebrow
        featured_href
        featured_title
        featured_title_accent
        featured_description
        featured_cta_label
        hero_eyebrow
        hero_headline
        hero_headline_accent
        hero_subheadline
        hero_primary_cta
        hero_secondary_cta
        hero_secondary_href
        hero_trust { icon text }
        footer_description
        footer_legal
        footer_columns {
          ... on Set_FooterColumns_Column {
            title
            links { label href }
          }
        }
        footer_social { platform { value } href }
        gtm_id
        ga4_id
        meta_pixel_id
      }
    }
  }
`,S=`
  query GetSeoGlobals {
    globalSet(handle: "seo") {
      ... on GlobalSet_Seo {
        seo_locale
        seo_keywords
        twitter_card_type { value }
        twitter_site_handle
        twitter_creator_handle
        organization_name
        organization_logo { url }
        organization_email
        organization_phone
        organization_address
      }
    }
  }
`;var x=e.i(61969);function A(e){return(e??[]).filter(e=>null!==e).filter(e=>!(0,x.isHiddenServicePath)(e.href)).map(e=>({label:e.label,href:e.href}))}let T=async function(){(0,w.cacheTag)("globals"),(0,w.cacheLife)({revalidate:y.CACHE_DURATION_CONTENT});let e=await (0,C.executeGraphQLQuery)(E);if(!e.globalSet)throw Error("Missing CP content: site globals (settings) not found.");var t=e.globalSet;return{brand:{name:t.brand_name,mark:t.brand_mark,tagline:t.brand_tagline??"",contactEmail:t.brand_contact_email??""},nav:A(t.nav),courseMenu:{groups:(t.course_menu??[]).filter(e=>null!==e).map(e=>({label:e.label,icon:e.icon?.value??"book",hubHref:e.hub_href??"",links:(e.links??[]).filter(e=>null!==e).filter(e=>!(0,x.isHiddenServicePath)(e.href)).map(e=>({label:e.label,href:e.href,meta:e.meta??""}))})).filter(e=>e.links.length>0||""!==e.hubHref&&!(0,x.isHiddenServicePath)(e.hubHref)),featured:{eyebrow:t.featured_eyebrow??"",href:t.featured_href??"",title:t.featured_title??"",titleAccent:t.featured_title_accent??"",description:t.featured_description??"",ctaLabel:t.featured_cta_label??""}},hero:{eyebrow:t.hero_eyebrow??"",headline:t.hero_headline,headlineAccent:t.hero_headline_accent??"",subheadline:t.hero_subheadline??"",primaryCta:t.hero_primary_cta??"",secondaryCta:t.hero_secondary_cta??"",secondaryHref:t.hero_secondary_href??"",trust:(t.hero_trust??[]).filter(e=>null!==e).map(e=>({icon:e.icon,text:e.text}))},footer:{description:t.footer_description??"",legal:t.footer_legal??"",columns:(t.footer_columns??[]).filter(e=>null!==e).map(e=>({title:e.title,links:A(e.links)})).filter(e=>e.links.length>0),social:(t.footer_social??[]).filter(e=>null!==e&&null!==e.platform).map(e=>({platform:e.platform?.value??"",href:e.href}))},tracking:{gtmId:t.gtm_id??"",ga4Id:t.ga4_id??"",metaPixelId:t.meta_pixel_id??""}}};var P=(0,R.cache)(function(){return(0,v.cache)("default","80d26fdbdf99ba79d615489892aa3f3952d11a22f3",0,T,[])});(0,b.registerServerReference)(P,"80d26fdbdf99ba79d615489892aa3f3952d11a22f3",null),Object.defineProperty(P,"name",{value:"fetchSiteGlobals"});let N=async function(){var e;let t;return(0,w.cacheTag)("globals"),(0,w.cacheLife)({revalidate:y.CACHE_DURATION_CONTENT}),e=(await (0,C.executeGraphQLQuery)(S)).globalSet,t=e?.twitter_card_type?.value,{locale:e?.seo_locale?.trim()??"",keywords:(e?.seo_keywords??"").split(",").map(e=>e.trim()).filter(Boolean),twitterCard:"summary"===t||"summary_large_image"===t?t:void 0,twitterSite:e?.twitter_site_handle?.trim()??"",twitterCreator:e?.twitter_creator_handle?.trim()??"",organization:{name:e?.organization_name?.trim()??"",logo:e?.organization_logo?.url??"",email:e?.organization_email?.trim()??"",phone:e?.organization_phone?.trim()??"",address:e?.organization_address?.trim()??"",sameAs:[]}}};var k=(0,R.cache)(function(){return(0,v.cache)("default","80856fe38fc232269e0489a5da93dbf700aba2f764",0,N,[])});(0,b.registerServerReference)(k,"80856fe38fc232269e0489a5da93dbf700aba2f764",null),Object.defineProperty(k,"name",{value:"fetchSeoGlobals"});var H=e.i(3734),O=e.i(63123);function I(e){return e.replace(/\s+/g," ").trim()}function $(e,t,a){let r=(0,O.absoluteUrl)(t)??O.SITE,n=a?`: ${I(a)}`:"";return`- [${I(e)}](${r})${n}`}let M=async function(){(0,w.cacheTag)("globals","posts","categories"),(0,w.cacheLife)({revalidate:3600});let[e,t,a]=await Promise.all([P(),(0,H.fetchAllPosts)().catch(()=>[]),(0,H.fetchAllCategories)().catch(()=>[])]),{brand:r,nav:n,courseMenu:l,hero:o,footer:i}=e,s=[`# ${O.SITE_NAME}`,"",`> ${I(r.tagline)}`];for(let e of(s.push("",`## What ${O.SITE_NAME} Is`,"",I(i.description)),s.push("","## Main Sections",""),s.push($("Home","/",r.tagline)),n))s.push($(e.label,e.href));for(let e of(s.push("","## Exam Prep Courses",""),l.groups)){for(let t of(s.push(`### ${I(e.label)}`),e.links))s.push($(t.label,t.href,t.meta));s.push("")}if(t.length>0){for(let e of(s.push("## Blog Guides",""),t))s.push($(e.title,`/blog/${e.slug}`,e.excerpt));s.push("")}if(a.length>0){for(let e of(s.push("## Categories",""),a))s.push($(e.name,`/blog/category/${e.slug}`,e.description||e.tagline));s.push("")}return s.push("## Key Facts",""),o.eyebrow&&s.push(`- ${I(o.eyebrow)}`),l.featured.description&&s.push(`- ${I(l.featured.description)}`),r.contactEmail&&s.push(`- Contact: ${r.contactEmail}`),`${s.join("\n").trimEnd()}
`};var q=(0,R.cache)(function(){return(0,v.cache)("default","80ce917b33f93ed3378410872f656f32600a3962bc",0,M,[])});async function U(){return new Response(await q(),{headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400"}})}(0,b.registerServerReference)(q,"80ce917b33f93ed3378410872f656f32600a3962bc",null),Object.defineProperty(q,"name",{value:"buildLlmsTxt"}),e.s(["$$RSC_SERVER_CACHE_0",0,q,"GET",0,U],30214);var G=e.i(30214);let D=new t.AppRouteRouteModule({definition:{kind:a.RouteKind.APP_ROUTE,page:"/llms.txt/route",pathname:"/llms.txt",filename:"route",bundlePath:""},distDir:".next-verify-live",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/llms.txt/route.ts",nextConfigOutput:"",userland:G,...{}}),{workAsyncStorage:z,workUnitAsyncStorage:L,serverHooks:j}=D;async function F(e,t,r){r.requestMeta&&(0,n.setRequestMeta)(e,r.requestMeta),D.isDev&&(0,n.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let b="/llms.txt/route";b=b.replace(/\/index$/,"")||"/";let v=await D.prepare(e,t,{srcPage:b,multiZoneDraftMode:!1});if(!v)return t.statusCode=400,t.end("Bad Request"),null==r.waitUntil||r.waitUntil.call(r,Promise.resolve()),null;let{buildId:R,deploymentId:w,params:y,nextConfig:C,parsedUrl:E,isDraftMode:S,prerenderManifest:x,routerServerContext:A,isOnDemandRevalidate:T,revalidateOnlyGenerated:P,resolvedPathname:N,clientReferenceManifest:k,serverActionsManifest:H}=v,O=(0,i.normalizeAppPath)(b),I=!!(x.dynamicRoutes[O]||x.routes[N]),$=async()=>((null==A?void 0:A.render404)?await A.render404(e,t,E,!1):t.end("This page could not be found"),null);if(I&&!S){let e=!!x.routes[N],t=x.dynamicRoutes[O];if(t&&!1===t.fallback&&!e){if(C.adapterPath)return await $();throw new m.NoFallbackError}}let M=null;!I||D.isDev||S||(M="/index"===(M=N)?"/":M);let q=!0===D.isDev||!I,U=I&&!q;H&&k&&(0,o.setManifestsSingleton)({page:b,clientReferenceManifest:k,serverActionsManifest:H});let G=e.method||"GET",z=(0,l.getTracer)(),L=z.getActiveScopeSpan(),j=!!(null==A?void 0:A.isWrappedByNextServer),F=!!(0,n.getRequestMeta)(e,"minimalMode"),K=(0,n.getRequestMeta)(e,"incrementalCache")||await D.getIncrementalCache(e,C,x,F);null==K||K.resetRequestCache(),globalThis.__incrementalCache=K;let B={params:y,previewProps:x.preview,renderOpts:{experimental:{authInterrupts:!!C.experimental.authInterrupts},cacheComponents:!!C.cacheComponents,supportsDynamicResponse:q,incrementalCache:K,cacheLifeProfiles:C.cacheLife,waitUntil:r.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(t,a,r,n)=>D.onRequestError(e,t,r,n,A)},sharedContext:{buildId:R,deploymentId:w}},Q=new s.NodeNextRequest(e),V=new s.NodeNextResponse(t),W=u.NextRequestAdapter.fromNodeNextRequest(Q,(0,u.signalFromNodeResponse)(t));try{let n,o=async e=>D.handle(W,B).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":t.statusCode,"next.rsc":!1});let a=z.getRootSpanAttributes();if(!a)return;if(a.get("next.span_type")!==c.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${a.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let r=a.get("next.route");if(r){let t=`${G} ${r}`;e.setAttributes({"next.route":r,"http.route":r,"next.span_name":t}),e.updateName(t),n&&n!==e&&(n.setAttribute("http.route",r),n.updateName(t))}else e.updateName(`${G} ${b}`)}),i=async n=>{var l,i;let s=async({previousCacheEntry:a})=>{try{if(!F&&T&&P&&!a)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let l=await o(n);e.fetchMetrics=B.renderOpts.fetchMetrics;let i=B.renderOpts.pendingWaitUntil;i&&r.waitUntil&&(r.waitUntil(i),i=void 0);let s=B.renderOpts.collectedTags;if(!I)return await (0,h.sendResponse)(Q,V,l,B.renderOpts.pendingWaitUntil),null;{let e=await l.blob(),t=(0,f.toNodeOutgoingHttpHeaders)(l.headers);s&&(t[_.NEXT_CACHE_TAGS_HEADER]=s),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let a=void 0!==B.renderOpts.collectedRevalidate&&!(B.renderOpts.collectedRevalidate>=_.INFINITE_CACHE)&&B.renderOpts.collectedRevalidate,r=void 0===B.renderOpts.collectedExpire||B.renderOpts.collectedExpire>=_.INFINITE_CACHE?void 0:B.renderOpts.collectedExpire;return{value:{kind:g.CachedRouteKind.APP_ROUTE,status:l.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:a,expire:r}}}}catch(t){throw(null==a?void 0:a.isStale)&&await D.onRequestError(e,t,{routerKind:"App Router",routePath:b,routeType:"route",revalidateReason:(0,d.getRevalidateReason)({isStaticGeneration:U,isOnDemandRevalidate:T})},!1,A),t}},u=await D.handleResponse({req:e,nextConfig:C,cacheKey:M,routeKind:a.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:x,isRoutePPREnabled:!1,isOnDemandRevalidate:T,revalidateOnlyGenerated:P,responseGenerator:s,waitUntil:r.waitUntil,isMinimalMode:F});if(!I)return null;if((null==u||null==(l=u.value)?void 0:l.kind)!==g.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==u||null==(i=u.value)?void 0:i.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});F||t.setHeader("x-nextjs-cache",T?"REVALIDATED":u.isMiss?"MISS":u.isStale?"STALE":"HIT"),S&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let c=(0,f.fromNodeOutgoingHttpHeaders)(u.value.headers);return F&&I||c.delete(_.NEXT_CACHE_TAGS_HEADER),!u.cacheControl||t.getHeader("Cache-Control")||c.get("Cache-Control")||c.set("Cache-Control",(0,p.getCacheControlHeader)(u.cacheControl)),await (0,h.sendResponse)(Q,V,new Response(u.value.body,{headers:c,status:u.value.status||200})),null};j&&L?await i(L):(n=z.getActiveScopeSpan(),await z.withPropagatedContext(e.headers,()=>z.trace(c.BaseServerSpan.handleRequest,{spanName:`${G} ${b}`,kind:l.SpanKind.SERVER,attributes:{"http.method":G,"http.target":e.url}},i),void 0,!j))}catch(t){if(t instanceof m.NoFallbackError||await D.onRequestError(e,t,{routerKind:"App Router",routePath:O,routeType:"route",revalidateReason:(0,d.getRevalidateReason)({isStaticGeneration:U,isOnDemandRevalidate:T})},!1,A),I)throw t;return await (0,h.sendResponse)(Q,V,new Response(null,{status:500})),null}}e.s(["handler",0,F,"patchFetch",0,function(){return(0,r.patchFetch)({workAsyncStorage:z,workUnitAsyncStorage:L})},"routeModule",0,D,"serverHooks",0,j,"workAsyncStorage",0,z,"workUnitAsyncStorage",0,L],16434)}];

//# sourceMappingURL=0z~i_next_dist_esm_build_templates_app-route_04txujg.js.map