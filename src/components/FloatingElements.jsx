const Flower = ({ size = 40, petal = '#F5D0DB', center = '#F9A8C9' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
    <g transform="translate(50 50)">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-24"
          rx="7"
          ry="15"
          fill={petal}
          opacity="0.88"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="12" fill={center} />
    </g>
  </svg>
);

const Sparkle = ({ size = 20, color = '#E8A4B8' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 2 L13.6 9.4 L21 11 L13.6 12.6 L12 20 L10.4 12.6 L3 11 L10.4 9.4 Z"
      fill={color}
    />
  </svg>
);

const ELEMENTS = [
  { type:'flower', top:'7%',  left:'5%',   size:38, anim:'anim-float',  dur:'9s',  delay:'0s',   opacity:0.28, petal:'#F5D0DB' },
  { type:'spark',  top:'13%', right:'9%',  size:17, anim:'anim-spark',  dur:'4.5s',delay:'0.6s', opacity:0.4,  color:'#F09AB8' },
  { type:'flower', top:'30%', left:'2%',   size:26, anim:'anim-floatb', dur:'12s', delay:'1.8s', opacity:0.22, petal:'#FCD9E5', center:'#FAC8D8' },
  { type:'spark',  top:'26%', right:'6%',  size:22, anim:'anim-spark',  dur:'5.5s',delay:'1.2s', opacity:0.35, color:'#D4849A' },
  { type:'flower', top:'50%', right:'7%',  size:34, anim:'anim-float',  dur:'8s',  delay:'3s',   opacity:0.25, petal:'#F8B4CC' },
  { type:'spark',  top:'60%', left:'7%',   size:15, anim:'anim-spark',  dur:'3.8s',delay:'0.9s', opacity:0.38, color:'#E8A4B8' },
  { type:'flower', top:'72%', right:'11%', size:22, anim:'anim-floatb', dur:'10s', delay:'2.2s', opacity:0.22, petal:'#FCD9E5', center:'#F9A8C9' },
  { type:'spark',  top:'80%', left:'14%',  size:25, anim:'anim-spark',  dur:'6s',  delay:'1.5s', opacity:0.3,  color:'#F09AB8' },
  { type:'flower', top:'90%', right:'4%',  size:30, anim:'anim-float',  dur:'7.5s',delay:'4s',   opacity:0.24, petal:'#F5D0DB' },
  { type:'spark',  top:'44%', left:'90%',  size:14, anim:'anim-spark',  dur:'4s',  delay:'2.8s', opacity:0.32, color:'#D4849A' },
];

export default function FloatingElements() {
  return (
    <div className="floating-bg" aria-hidden="true">
      {ELEMENTS.map((el, i) => {
        const style = {
          '--dur':   el.dur,
          '--delay': el.delay,
          opacity:   el.opacity,
          ...(el.top   && { top:   el.top   }),
          ...(el.left  && { left:  el.left  }),
          ...(el.right && { right: el.right }),
        };
        return (
          <div key={i} className={`float-el ${el.anim}`} style={style}>
            {el.type === 'flower'
              ? <Flower size={el.size} petal={el.petal} center={el.center} />
              : <Sparkle size={el.size} color={el.color} />}
          </div>
        );
      })}
    </div>
  );
}
