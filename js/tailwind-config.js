tailwind.config = {
  theme: { extend: {
    colors: {
      primary:'#8b121c','primary-container':'#b91c1c','on-primary':'#ffffff','primary-fixed':'#dcfce7',
      secondary:'#c81e1e','secondary-container':'#dc2626','secondary-fixed':'#fee2e2',
      'tertiary-fixed':'#fde68a','tertiary-fixed-dim':'#f59e0b','tertiary-container':'#713f12',
      error:'#991b1b','error-container':'#fee2e2',
      surface:'#f9fafb',background:'#f9fafb','surface-container-lowest':'#ffffff','surface-container-low':'#f4f4f5',
      'surface-container':'#ebebee','surface-container-high':'#e2e2e7','surface-container-highest':'#d4d4dc',
      'on-surface':'#18181b','on-surface-variant':'#52525b',outline:'#71717a'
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
