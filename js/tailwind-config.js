tailwind.config = {
  theme: { extend: {
    colors: {
      primary:'#00254a','primary-container':'#173b65','on-primary':'#ffffff','primary-fixed':'#d4e3ff',
      secondary:'#0051d5','secondary-container':'#316bf3','secondary-fixed':'#dbe1ff',
      'tertiary-fixed':'#ffdf99','tertiary-fixed-dim':'#f0c04f','tertiary-container':'#4b3700',
      error:'#ba1a1a','error-container':'#ffdad6',
      surface:'#f8f9ff',background:'#f8f9ff','surface-container-lowest':'#ffffff','surface-container-low':'#eff4ff',
      'surface-container':'#e5eeff','surface-container-high':'#dce9ff','surface-container-highest':'#d3e4fe',
      'on-surface':'#0b1c30','on-surface-variant':'#43474f',outline:'#73777f'
    },
    fontFamily:{ sans:['Inter','sans-serif'] },
    fontSize:{
      'display-lg':['48px',{lineHeight:'56px',letterSpacing:'-0.02em',fontWeight:'700'}],
      'headline-lg':['32px',{lineHeight:'40px',fontWeight:'600'}],
      'headline-md':['24px',{lineHeight:'32px',fontWeight:'600'}],
      'headline-sm':['20px',{lineHeight:'28px',fontWeight:'600'}],
      'title-md':['16px',{lineHeight:'24px',fontWeight:'600'}],
      'body-md':['14px',{lineHeight:'22px'}],
      'body-sm':['13px',{lineHeight:'18px'}],
      'label-md':['14px',{lineHeight:'20px',fontWeight:'500'}],
      'label-sm':['12px',{lineHeight:'16px',fontWeight:'600'}],
      'caption':['11px',{lineHeight:'14px',letterSpacing:'0.03em',fontWeight:'500'}]
    }
  }}
}