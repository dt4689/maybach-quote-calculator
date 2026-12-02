/* Rates from the Maybach price list. Edit rates here; both pages read this file. */
window.MAYBACH={phone:"919892904433",phoneText:"+91 98929 04433",site:"maybachrental.com",months:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
packages:[{key:"p4",h:4,km:40,label:"4 hrs / 40 km"},{key:"p8",h:8,km:80,label:"8 hrs / 80 km"},{key:"p12",h:12,km:120,label:"12 hrs / 120 km"}],
cars:[
{"id":1,"name":"BMW M5","colour":"White","body":"sedan","seats":5,"p4":5000,"p8":7000,"p12":12600,"xh":700,"xk":70},
{"id":2,"name":"BMW M5","colour":"Red","body":"sedan","seats":5,"p4":5000,"p8":7000,"p12":12600,"xh":700,"xk":70},
{"id":3,"name":"Mercedes E-Class","colour":"White","body":"sedan","seats":5,"p4":5000,"p8":7000,"p12":12600,"xh":700,"xk":70},
{"id":4,"name":"Mercedes E-Class","colour":"Black","body":"sedan","seats":5,"p4":5000,"p8":7000,"p12":12600,"xh":700,"xk":70},
{"id":5,"name":"Audi A8L","colour":"White","body":"sedan","seats":5,"p4":8000,"p8":12000,"p12":21600,"xh":1200,"xk":120},
{"id":6,"name":"Audi A8L","colour":"Black","body":"sedan","seats":4,"p4":8000,"p8":12000,"p12":21600,"xh":1200,"xk":120},
{"id":7,"name":"Audi Q7","colour":"White","body":"suv","seats":6,"p4":8000,"p8":12000,"p12":21600,"xh":1200,"xk":120},
{"id":8,"name":"Audi Q7","colour":"Red","body":"suv","seats":7,"p4":8000,"p8":12000,"p12":21600,"xh":1200,"xk":120},
{"id":9,"name":"Range Rover Vogue","colour":"Black","body":"suv","seats":5,"p4":8000,"p8":12000,"p12":21600,"xh":1200,"xk":120},
{"id":10,"name":"Mercedes-Maybach S600","colour":"White","body":"sedan","seats":4,"p4":8000,"p8":12000,"p12":21600,"xh":1200,"xk":120},
{"id":11,"name":"BMW 7 Series","colour":"White (car 1)","body":"sedan","seats":5,"p4":8000,"p8":12000,"p12":21600,"xh":1200,"xk":120},
{"id":12,"name":"BMW 7 Series","colour":"White (car 2)","body":"sedan","seats":5,"p4":8000,"p8":12000,"p12":21600,"xh":1200,"xk":120},
{"id":13,"name":"Maybach GLS600","colour":"White","body":"suv","seats":7,"p4":10000,"p8":15000,"p12":27000,"xh":1500,"xk":150},
{"id":14,"name":"Maybach Original S600","colour":"White","body":"sedan","seats":5,"p4":10000,"p8":15000,"p12":27000,"xh":1500,"xk":150},
{"id":15,"name":"Mercedes-AMG E63 Convertible","colour":"White","body":"conv","seats":4,"p4":10000,"p8":15000,"p12":27000,"xh":1500,"xk":150},
{"id":16,"name":"Range Rover Vogue","colour":"White","body":"suv","seats":5,"p4":10000,"p8":15000,"p12":27000,"xh":1500,"xk":150},
{"id":17,"name":"Maybach V600 Limo","colour":"Black","body":"van","seats":6,"p4":16000,"p8":20000,"p12":36000,"xh":2000,"xk":200},
{"id":18,"name":"Bentley Flying Spur W12","colour":"White","body":"sedan","seats":5,"p4":16000,"p8":20000,"p12":36000,"xh":2000,"xk":200}
]};

/* Quote engine: package + extra hours (rounded up to the next full hour) + extra km. Best = cheapest package for the trip. */
window.MAYBACH.quote=function(car,hours,km,force){
  const M=window.MAYBACH,H=Math.max(0,+hours||0),K=Math.max(0,+km||0);
  const opts=M.packages.map(p=>{const eh=Math.max(0,Math.ceil(H-p.h-1e-9)),ek=Math.max(0,Math.ceil(K-p.km-1e-9));
    const base=car[p.key],hc=eh*car.xh,kc=ek*car.xk;return{pkg:p,base,eh,ek,hc,kc,total:base+hc+kc}});
  const best=opts.reduce((a,b)=>b.total<a.total?b:a);
  const pick=force?opts.find(o=>o.pkg.key===force):best;
  return{opts,best,pick};
};
window.MAYBACH.inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
window.MAYBACH.carSvg=function(body,colour){
  const fill=/black/i.test(colour)?'#1c1c1f':/red/i.test(colour)?'#b3202a':'#f3f1ec',edge=/white/i.test(colour)?'#bdb6a6':'#000';
  const shapes={
   sedan:'M8 44 Q10 34 26 32 L44 22 Q52 18 66 18 L92 18 Q104 18 114 28 L126 32 Q140 34 142 44 L142 50 L8 50 Z',
   suv:'M8 46 Q8 34 20 32 L32 18 Q36 14 46 14 L106 14 Q116 14 122 22 L132 32 Q142 34 142 46 L142 52 L8 52 Z',
   van:'M6 48 L6 26 Q6 12 22 12 L118 12 Q130 12 136 24 L144 36 Q146 40 146 48 L146 54 L6 54 Z',
   conv:'M8 44 Q10 36 26 34 L56 32 L62 24 L66 24 L70 32 L126 32 Q140 34 142 44 L142 50 L8 50 Z'};
  const glass={sedan:'M48 24 L64 21 L90 21 Q100 21 108 30 L44 31 Z',suv:'M36 30 L46 18 L104 18 Q112 18 118 26 L124 30 Z',van:'M12 28 L12 22 Q12 17 20 17 L116 17 Q124 17 128 24 L132 30 Z',conv:'M60 31 L64 27 L66 31 Z'}[body];
  const wy={van:54,suv:52}[body]||50;
  return '<svg viewBox="0 0 150 66" aria-hidden="true"><ellipse cx="75" cy="'+(wy+9)+'" rx="66" ry="3" fill="#000" opacity=".35"/><path d="'+shapes[body]+'" fill="'+fill+'" stroke="'+edge+'" stroke-width=".8"/><path d="'+glass+'" fill="#2a3340" opacity=".85"/><path d="M14 40 L136 40" stroke="#d8b45a" stroke-width=".7" opacity=".7"/>'+[36,114].map(x=>'<circle cx="'+x+'" cy="'+wy+'" r="9" fill="#111"/><circle cx="'+x+'" cy="'+wy+'" r="4.5" fill="#9a9a9a"/>').join('')+'</svg>';
};
