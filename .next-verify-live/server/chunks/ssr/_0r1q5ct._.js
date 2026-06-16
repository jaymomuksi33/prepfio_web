module.exports=[26629,a=>{"use strict";a.s(["filterStrings",0,function(a){return(a??[]).filter(a=>"string"==typeof a)},"lv",0,function(a){return a?.value??""},"mapPageMeta",0,function(a){return{title:a.seo_title??"",description:a.meta_description??""}},"oneOf",0,function(a,b,c){return a.find(a=>a===b)??c},"paginatedRows",0,function(a){let b=a.entries;return{data:(b?.data??[]).filter(a=>null!==a),pageInfo:{total:b?.total??0,currentPage:b?.current_page??1,perPage:b?.per_page??0,lastPage:b?.last_page??1,hasMorePages:b?.has_more_pages??!1}}},"rows",0,function(a){return(a.entries?.data??[]).filter(a=>null!==a)}])},42149,27043,a=>{"use strict";let b=`
  seo_title
  meta_description
  og_title
  og_description
  og_type { value }
  robots_indexing { value }
  robots_follow_links { value }
`;a.s(["SEO_CORE_FIELDS",0,b],42149),a.s(["robotsFlags",0,function(a,b){return{..."noindex"===a?{noIndex:!0}:{},..."nofollow"===b?{noFollow:!0}:{}}},"toArticleSchemaType",0,function(a){return"Article"===a||"BlogPosting"===a||"NewsArticle"===a?a:void 0},"toOgType",0,function(a){return"website"===a||"article"===a||"profile"===a?a:void 0}],27043)},94930,a=>{"use strict";var b=a.i(14572),c=a.i(8412),d=a.i(91973),e=a.i(88833),f=a.i(2293),g=a.i(22032),h=a.i(26629);let i=`
  query GetProblemSection {
    entry(collection: "sections", slug: "problem") {
      ... on Entry_Sections_Problem {
        eyebrow headline headline_accent lead
        ps_pain_points { label body }
        image fail_value fail_label retake_value retake_label wait_value wait_label
      }
    }
  }
`,j=`
  query GetStepsSection {
    entry(collection: "sections", slug: "steps") {
      ... on Entry_Sections_Steps {
        eyebrow headline headline_accent
        st_steps { n title body }
        cta_label cta_note
      }
    }
  }
`,k=`
  query GetOutcomesSection {
    entry(collection: "sections", slug: "outcomes") {
      ... on Entry_Sections_Outcomes {
        eyebrow headline headline_accent lead
        oc_items { icon { value } stat stat_label headline body }
      }
    }
  }
`,l=`
  query GetWhyChooseSection {
    entry(collection: "sections", slug: "why-choose") {
      ... on Entry_Sections_WhyChoose {
        eyebrow headline headline_accent lead
        wc_rows { label others { value } }
        footnote
      }
    }
  }
`,m=`
  query GetFinalCtaSection {
    entry(collection: "sections", slug: "final-cta") {
      ... on Entry_Sections_FinalCta {
        eyebrow headline headline_accent lead
        fc_trust_bullets { icon { value } label }
        primary_label secondary_label secondary_href
        quote_text quote_name quote_outcome
        image stat1_label stat1_value stat2_label stat2_value
      }
    }
  }
`,n=`
  query GetCredentialStripSection {
    entry(collection: "sections", slug: "credential-strip") {
      ... on Entry_Sections_CredentialStrip {
        rating rating_label review_count
        cs_platforms
        cs_live_events { name city exam score time }
        schools_label
        cs_schools { name sub }
      }
    }
  }
`,o=`
  query GetPassPredictionSection {
    entry(collection: "sections", slug: "pass-prediction") {
      ... on Entry_Sections_PassPrediction {
        eyebrow headline headline_accent lead
        pp_bullets
        widget_title widget_meta widget_score widget_band_caption focus_label
        pp_focus { label value }
      }
    }
  }
`,p=`
  query GetNgnDemoSection {
    entry(collection: "sections", slug: "ngn-demo") {
      ... on Entry_Sections_NgnDemo {
        eyebrow headline headline_accent headline_suffix subline
        ngn_cards {
          layout { value }
          item_type_label bank_count category stem rationale
          bowtie_condition
          options { text correct }
          cloze_sentence cloze_blanks cloze_chips
          matrix_columns
          matrix_rows { label correct_column }
          trend_series { time value flag }
          highlight_text
          cluster_steps { label outcome }
        }
      }
    }
  }
`,q=["multi-select","bowtie","cloze","matrix","trend","highlight","cluster"],r=async function(){(0,e.cacheTag)("sections","section:problem"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(i);if(!a.entry)throw Error("Missing CP content: sections/problem singleton not found.");var b=a.entry;return{eyebrow:b.eyebrow,headline:b.headline,headlineAccent:b.headline_accent??"",lead:b.lead??"",painPoints:(b.ps_pain_points??[]).filter(a=>null!==a).map(a=>({label:a.label,body:a.body})),image:b.image??"",failValue:b.fail_value??"",failLabel:b.fail_label??"",retakeValue:b.retake_value??"",retakeLabel:b.retake_label??"",waitValue:b.wait_value??"",waitLabel:b.wait_label??""}};var s=(0,d.cache)(function(){return(0,c.cache)("default","807877f5aa6803c3a2905d7e268cee6e9eefa6096c",0,r,[])});(0,b.registerServerReference)(s,"807877f5aa6803c3a2905d7e268cee6e9eefa6096c",null),Object.defineProperty(s,"name",{value:"fetchProblemSection"});let t=async function(){(0,e.cacheTag)("sections","section:steps"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(j);if(!a.entry)throw Error("Missing CP content: sections/steps singleton not found.");var b=a.entry;return{eyebrow:b.eyebrow,headline:b.headline,headlineAccent:b.headline_accent??"",steps:(b.st_steps??[]).filter(a=>null!==a).map(a=>({n:a.n,title:a.title,body:a.body})),ctaLabel:b.cta_label??"",ctaNote:b.cta_note??""}};var u=(0,d.cache)(function(){return(0,c.cache)("default","804f62c46b1326122fa5f43cef608ed0604bf3b7b4",0,t,[])});(0,b.registerServerReference)(u,"804f62c46b1326122fa5f43cef608ed0604bf3b7b4",null),Object.defineProperty(u,"name",{value:"fetchStepsSection"});let v=["dollar","timer","shield","briefcase"],w=async function(){(0,e.cacheTag)("sections","section:outcomes"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(k);if(!a.entry)throw Error("Missing CP content: sections/outcomes singleton not found.");var b=a.entry;return{eyebrow:b.eyebrow,headline:b.headline,headlineAccent:b.headline_accent??"",lead:b.lead??"",items:(b.oc_items??[]).filter(a=>null!==a).map(a=>({icon:(0,h.oneOf)(v,(0,h.lv)(a.icon),"shield"),stat:a.stat,statLabel:a.stat_label??"",headline:a.headline,body:a.body}))}};var x=(0,d.cache)(function(){return(0,c.cache)("default","80ef501bab620b67af2d44e6919fa32ed626132e2f",0,w,[])});(0,b.registerServerReference)(x,"80ef501bab620b67af2d44e6919fa32ed626132e2f",null),Object.defineProperty(x,"name",{value:"fetchOutcomesSection"});let y=["No","Partial","Mixed","Some","Limited","Unknown","Text only"],z=async function(){(0,e.cacheTag)("sections","section:why-choose"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(l);if(!a.entry)throw Error("Missing CP content: sections/why-choose singleton not found.");var b=a.entry;return{eyebrow:b.eyebrow,headline:b.headline,headlineAccent:b.headline_accent??"",lead:b.lead??"",rows:(b.wc_rows??[]).filter(a=>null!==a).map(a=>{var b;let c;return{label:a.label,others:(b=a.others,"yes"===(c=(0,h.lv)(b))||(0,h.oneOf)(y,c,"No"))}}),footnote:b.footnote??""}};var A=(0,d.cache)(function(){return(0,c.cache)("default","80c624cf73117671f85430090d22ff8aebdd719aac",0,z,[])});(0,b.registerServerReference)(A,"80c624cf73117671f85430090d22ff8aebdd719aac",null),Object.defineProperty(A,"name",{value:"fetchWhyChooseSection"});let B=["timer","shield","sparkles"],C=async function(){(0,e.cacheTag)("sections","section:final-cta"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(m);if(!a.entry)throw Error("Missing CP content: sections/final-cta singleton not found.");var b=a.entry;return{eyebrow:b.eyebrow,headline:b.headline,headlineAccent:b.headline_accent??"",lead:b.lead??"",trustBullets:(b.fc_trust_bullets??[]).filter(a=>null!==a).map(a=>({icon:(0,h.oneOf)(B,(0,h.lv)(a.icon),"shield"),label:a.label})),primaryLabel:b.primary_label??"",secondaryLabel:b.secondary_label??"",secondaryHref:b.secondary_href??"",quoteText:b.quote_text??"",quoteName:b.quote_name??"",quoteOutcome:b.quote_outcome??"",image:b.image??"",stat1Label:b.stat1_label??"",stat1Value:b.stat1_value??"",stat2Label:b.stat2_label??"",stat2Value:b.stat2_value??""}};var D=(0,d.cache)(function(){return(0,c.cache)("default","80e5a72e4cab23c91dafd7eb759aee2d2abea244e6",0,C,[])});(0,b.registerServerReference)(D,"80e5a72e4cab23c91dafd7eb759aee2d2abea244e6",null),Object.defineProperty(D,"name",{value:"fetchFinalCtaSection"});let E=async function(){(0,e.cacheTag)("sections","section:credential-strip"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(n);if(!a.entry)throw Error("Missing CP content: sections/credential-strip singleton not found.");var b=a.entry;return{rating:b.rating,ratingLabel:b.rating_label??"",reviewCount:b.review_count??"",platforms:(0,h.filterStrings)(b.cs_platforms),liveEvents:(b.cs_live_events??[]).filter(a=>null!==a).map(a=>({name:a.name,city:a.city??"",exam:a.exam??"",score:a.score??"",time:a.time??""})),schoolsLabel:b.schools_label??"",schools:(b.cs_schools??[]).filter(a=>null!==a).map(a=>({name:a.name,sub:a.sub??""}))}};var F=(0,d.cache)(function(){return(0,c.cache)("default","8030b9abfaedd8f184cb950fac72c89a197be4567f",0,E,[])});(0,b.registerServerReference)(F,"8030b9abfaedd8f184cb950fac72c89a197be4567f",null),Object.defineProperty(F,"name",{value:"fetchCredentialStripSection"});let G=async function(){(0,e.cacheTag)("sections","section:pass-prediction"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(o);if(!a.entry)throw Error("Missing CP content: sections/pass-prediction singleton not found.");var b=a.entry;return{eyebrow:b.eyebrow,headline:b.headline,headlineAccent:b.headline_accent??"",lead:b.lead??"",bullets:(0,h.filterStrings)(b.pp_bullets),widgetTitle:b.widget_title??"",widgetMeta:b.widget_meta??"",widgetScore:b.widget_score??0,widgetBandCaption:b.widget_band_caption??"",focusLabel:b.focus_label??"",focus:(b.pp_focus??[]).filter(a=>null!==a).map(a=>({label:a.label,value:a.value??0}))}};var H=(0,d.cache)(function(){return(0,c.cache)("default","80f2931043f37b72fbda63b78e353093cde439c6d0",0,G,[])});function I(a,b){let c=(a.options??[]).filter(a=>null!==a).map(a=>({text:a.text,correct:a.correct??!1})),d=(a.matrix_rows??[]).filter(a=>null!==a).map(a=>({label:a.label,correctColumn:a.correct_column??0})),e=(a.trend_series??[]).filter(a=>null!==a).map(a=>({time:a.time,value:a.value,...a.flag?{flag:!0}:{}})),f=(a.cluster_steps??[]).filter(a=>null!==a).map(a=>({label:a.label,outcome:a.outcome??""})),g=(0,h.filterStrings)(a.cloze_blanks),i=(0,h.filterStrings)(a.cloze_chips),j=(0,h.filterStrings)(a.matrix_columns);return{id:`ngn-${b}`,layout:(0,h.oneOf)(q,(0,h.lv)(a.layout),"multi-select"),itemTypeLabel:a.item_type_label,bankCount:a.bank_count??"",category:a.category??"",stem:a.stem,rationale:a.rationale,...c.length?{options:c}:{},...a.bowtie_condition?{bowtieCondition:a.bowtie_condition}:{},...a.cloze_sentence?{clozeSentence:a.cloze_sentence}:{},...g.length?{clozeBlanks:g}:{},...i.length?{clozeChips:i}:{},...j.length?{matrixColumns:j}:{},...d.length?{matrixRows:d}:{},...e.length?{trendSeries:e}:{},...a.highlight_text?{highlightText:a.highlight_text}:{},...f.length?{clusterSteps:f}:{}}}(0,b.registerServerReference)(H,"80f2931043f37b72fbda63b78e353093cde439c6d0",null),Object.defineProperty(H,"name",{value:"fetchPassPredictionSection"});let J=async function(){(0,e.cacheTag)("sections","section:ngn-demo"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(p);if(!a.entry)throw Error("Missing CP content: sections/ngn-demo singleton not found.");var b=a.entry;return{eyebrow:b.eyebrow??"",headline:b.headline,headlineAccent:b.headline_accent??"",headlineSuffix:b.headline_suffix??"",subline:b.subline??"",cards:(b.ngn_cards??[]).filter(a=>null!==a).map(I)}};var K=(0,d.cache)(function(){return(0,c.cache)("default","807a31b7724e3ded9ff40e952a9f648a90a664f2fb",0,J,[])});(0,b.registerServerReference)(K,"807a31b7724e3ded9ff40e952a9f648a90a664f2fb",null),Object.defineProperty(K,"name",{value:"fetchNgnDemoSection"}),a.s(["$$RSC_SERVER_CACHE_0",0,s,"$$RSC_SERVER_CACHE_1",0,u,"$$RSC_SERVER_CACHE_2",0,x,"$$RSC_SERVER_CACHE_3",0,A,"$$RSC_SERVER_CACHE_4",0,D,"$$RSC_SERVER_CACHE_5",0,F,"$$RSC_SERVER_CACHE_6",0,H,"$$RSC_SERVER_CACHE_7",0,K,"fetchCredentialStripSection",0,F,"fetchFinalCtaSection",0,D,"fetchNgnDemoSection",0,K,"fetchOutcomesSection",0,x,"fetchPassPredictionSection",0,H,"fetchProblemSection",0,s,"fetchStepsSection",0,u,"fetchWhyChooseSection",0,A],94930)},8344,a=>{"use strict";var b=a.i(14572),c=a.i(8412),d=a.i(91973),e=a.i(88833),f=a.i(2293),g=a.i(22032),h=a.i(26629);let i=`
  query GetAllTestimonials {
    entries(collection: "testimonials", limit: 50) {
      data {
        ... on Entry_Testimonials_Testimonial {
          slug
          name
          role
          exam
          quote
          score
          initial
          photo
        }
      }
    }
  }
`;function j(a){return{id:a.slug,name:a.name,role:a.role??void 0,exam:a.exam,quote:a.quote,score:a.score,initial:a.initial,photo:a.photo??null}}let k=async function(){(0,e.cacheTag)("testimonials"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(i);return(0,h.rows)(a).map(j)};var l=(0,d.cache)(function(){return(0,c.cache)("default","80c92893610c0248b6799a805950af76e2a8231465",0,k,[])});(0,b.registerServerReference)(l,"80c92893610c0248b6799a805950af76e2a8231465",null),Object.defineProperty(l,"name",{value:"fetchAllTestimonials"}),a.s(["$$RSC_SERVER_CACHE_0",0,l,"fetchAllTestimonials",0,l],8344)},71921,15578,42202,81535,a=>{"use strict";var b=a.i(14572),c=a.i(8412),d=a.i(91973),e=a.i(88833),f=a.i(2293),g=a.i(22032),h=a.i(26629);let i=`
  query GetAllExams {
    entries(collection: "exams", limit: 50) {
      data {
        ... on Entry_Exams_Exam {
          id
          slug
          code
          title
          meta
          mockup { value }
          color { value }
          features
        }
      }
    }
  }
`,j=["cyan","violet","emerald","amber","rose","sky"],k=["nclex","teas","hesi","banks","exit","fnp","ccrn"];function l(a){return{id:a.id,slug:a.slug,code:a.code,title:a.title,meta:a.meta,mockup:(0,h.oneOf)(k,(0,h.lv)(a.mockup),"nclex"),color:(0,h.oneOf)(j,(0,h.lv)(a.color),"cyan"),features:(a.features??[]).filter(a=>"string"==typeof a)}}let m=async function(){(0,e.cacheTag)("exams"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(i);return(0,h.rows)(a).map(l)};var n=(0,d.cache)(function(){return(0,c.cache)("default","8094ef9ed0bd20ba1d7b0e34e44a61917f2692b537",0,m,[])});(0,b.registerServerReference)(n,"8094ef9ed0bd20ba1d7b0e34e44a61917f2692b537",null),Object.defineProperty(n,"name",{value:"fetchAllExams"}),a.s(["$$RSC_SERVER_CACHE_0",0,n,"fetchAllExams",0,n],71921);let o=`
  query GetAllFaqs {
    entries(collection: "faqs", limit: 100) {
      data {
        ... on Entry_Faqs_Faq {
          slug
          question
          answer(format: "markdown")
        }
      }
    }
  }
`;function p(a){return{id:a.slug,question:a.question,answer:a.answer}}let q=async function(){(0,e.cacheTag)("faqs"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(o);return(0,h.rows)(a).map(p)};var r=(0,d.cache)(function(){return(0,c.cache)("default","80c8a6059576ab84d1fba476d586f5ca1e0e15f94f",0,q,[])});(0,b.registerServerReference)(r,"80c8a6059576ab84d1fba476d586f5ca1e0e15f94f",null),Object.defineProperty(r,"name",{value:"fetchAllFaqs"}),a.s(["$$RSC_SERVER_CACHE_0",0,r,"fetchAllFaqs",0,r],15578);let s=`
  query GetAllFeatures {
    entries(collection: "features", limit: 50) {
      data {
        ... on Entry_Features_Feature {
          id
          icon { value }
          title
          body
        }
      }
    }
  }
`,t=["target","brain","video","trend","book","mobile","shield","clock","sparkle","users","award"];function u(a){return{id:a.id,icon:(0,h.oneOf)(t,(0,h.lv)(a.icon),"target"),title:a.title,body:a.body}}let v=async function(){(0,e.cacheTag)("features"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(s);return(0,h.rows)(a).map(u)};var w=(0,d.cache)(function(){return(0,c.cache)("default","80dda1073a75ecbfecee267779c5f28ce7b61dc159",0,v,[])});(0,b.registerServerReference)(w,"80dda1073a75ecbfecee267779c5f28ce7b61dc159",null),Object.defineProperty(w,"name",{value:"fetchAllFeatures"}),a.s(["$$RSC_SERVER_CACHE_0",0,w,"fetchAllFeatures",0,w],42202);let x=`
  query GetAllStats {
    entries(collection: "stats", limit: 20) {
      data {
        ... on Entry_Stats_Stat {
          id
          value
          suffix
          format { value }
          label
        }
      }
    }
  }
`,y=["number","percent","rating"];function z(a){return{id:a.id,value:a.value??0,suffix:a.suffix??"",format:(0,h.oneOf)(y,(0,h.lv)(a.format),"number"),label:a.label}}let A=async function(){(0,e.cacheTag)("stats"),(0,e.cacheLife)({revalidate:f.CACHE_DURATION_CONTENT});let a=await (0,g.executeGraphQLQuery)(x);return(0,h.rows)(a).map(z)};var B=(0,d.cache)(function(){return(0,c.cache)("default","80abff9896c6f1808689473a6d4149986cd0a7a741",0,A,[])});(0,b.registerServerReference)(B,"80abff9896c6f1808689473a6d4149986cd0a7a741",null),Object.defineProperty(B,"name",{value:"fetchAllStats"}),a.s(["$$RSC_SERVER_CACHE_0",0,B,"fetchAllStats",0,B],81535)},56178,a=>{"use strict";var b=a.i(2150),c=a.i(19914),d=a.i(71921),e=a.i(15578),f=a.i(42202),g=a.i(81535),h=a.i(8344),i=a.i(5262),j=a.i(94930);a.s([],82114),a.i(82114),a.s(["800c0c044d6255aa622782ab29030ba2873c1a747f",()=>i.$$RSC_SERVER_CACHE_0,"8011c682180185d2667f5c969df0969f985a521a42",()=>i.$$RSC_SERVER_CACHE_4,"8030b9abfaedd8f184cb950fac72c89a197be4567f",()=>j.$$RSC_SERVER_CACHE_5,"804f62c46b1326122fa5f43cef608ed0604bf3b7b4",()=>j.$$RSC_SERVER_CACHE_1,"807877f5aa6803c3a2905d7e268cee6e9eefa6096c",()=>j.$$RSC_SERVER_CACHE_0,"807a31b7724e3ded9ff40e952a9f648a90a664f2fb",()=>j.$$RSC_SERVER_CACHE_7,"80856fe38fc232269e0489a5da93dbf700aba2f764",()=>b.$$RSC_SERVER_CACHE_1,"8094ef9ed0bd20ba1d7b0e34e44a61917f2692b537",()=>d.$$RSC_SERVER_CACHE_0,"80988fdb3707bf9623520053fecb5b914867134ce0",()=>i.$$RSC_SERVER_CACHE_1,"80a540f809671e3f5fa0d5539d09acc1c3172f17f4",()=>c.$$RSC_SERVER_CACHE_0,"80abff9896c6f1808689473a6d4149986cd0a7a741",()=>g.$$RSC_SERVER_CACHE_0,"80b4c25c8fb62adb7c11721b2fc9cf92cb8a7781bd",()=>i.$$RSC_SERVER_CACHE_5,"80c624cf73117671f85430090d22ff8aebdd719aac",()=>j.$$RSC_SERVER_CACHE_3,"80c8a6059576ab84d1fba476d586f5ca1e0e15f94f",()=>e.$$RSC_SERVER_CACHE_0,"80c92893610c0248b6799a805950af76e2a8231465",()=>h.$$RSC_SERVER_CACHE_0,"80d26fdbdf99ba79d615489892aa3f3952d11a22f3",()=>b.$$RSC_SERVER_CACHE_0,"80dda1073a75ecbfecee267779c5f28ce7b61dc159",()=>f.$$RSC_SERVER_CACHE_0,"80e5a72e4cab23c91dafd7eb759aee2d2abea244e6",()=>j.$$RSC_SERVER_CACHE_4,"80edcb04d5a3762e4c7e3c4e4c7cb9e67df4c25037",()=>i.$$RSC_SERVER_CACHE_2,"80ef501bab620b67af2d44e6919fa32ed626132e2f",()=>j.$$RSC_SERVER_CACHE_2,"80f2931043f37b72fbda63b78e353093cde439c6d0",()=>j.$$RSC_SERVER_CACHE_6,"80f6e31bddb35095c67f2aae861f202bfd6d4f1c75",()=>i.$$RSC_SERVER_CACHE_3,"c00c071792ca127674392bb4b9ea112d24cd5e5251",()=>i.$$RSC_SERVER_CACHE_6,"c05adc4689484dde0483f44863d9026b474b862a6c",()=>c.$$RSC_SERVER_CACHE_1],56178)}];

//# sourceMappingURL=_0r1q5ct._.js.map