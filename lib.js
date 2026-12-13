(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.BendLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function parts(rawT,rawR,rawAngle,rawK){
  const T=num(rawT,'السماكة'),R=num(rawR,'نصف قطر الثنية'),A=num(rawAngle,'زاوية الثنية'),K=num(rawK,'معامل K');
  if(T<=0)throw Error('السماكة يجب أن تكون أكبر من صفر.');
  if(R<0)throw Error('نصف قطر الثنية لا يكون سالبًا.');
  if(A<=0||A>180)throw Error('زاوية الثنية تكون أكبر من صفر وحتى 180 درجة.');
  if(K<0||K>0.5)throw Error('معامل K يكون بين صفر و0.5.');
  return {T,R,A,K};
}
function bend(t,r,angle,k){
  const P=parts(t,r,angle,k);
  const rad=P.A*Math.PI/180;
  const neutral=P.R+P.K*P.T,ba=rad*neutral,setback=(P.R+P.T)*Math.tan(rad/2);
  return {neutral,ba,setback,bd:2*setback-ba};
}
function flat(a,b,t,r,angle,k){
  const A=num(a,'الضلع الأول'),B=num(b,'الضلع الثاني');
  if(A<=0)throw Error('الضلع الأول يجب أن يكون أكبر من صفر.');
  if(B<=0)throw Error('الضلع الثاني يجب أن يكون أكبر من صفر.');
  const P=parts(t,r,angle,k);
  if(P.A>=180)throw Error('زاوية الثنية تكون أقل من 180 درجة في حساب الطول المفرد.');
  const rad=P.A*Math.PI/180,neutral=P.R+P.K*P.T,ba=rad*neutral;
  const bd=2*(P.R+P.T)*Math.tan(rad/2)-ba;
  return {ba,bd,length:A+B-bd};
}
function kFactor(a,b,flatLen,t,r,angle){
  const A=num(a,'الضلع الأول'),B=num(b,'الضلع الثاني'),F=num(flatLen,'الطول المفرد المقاس');
  if(A<=0)throw Error('الضلع الأول يجب أن يكون أكبر من صفر.');
  if(B<=0)throw Error('الضلع الثاني يجب أن يكون أكبر من صفر.');
  const T=num(t,'السماكة'),R=num(r,'نصف قطر الثنية'),G=num(angle,'زاوية الثنية');
  if(T<=0)throw Error('السماكة يجب أن تكون أكبر من صفر.');
  if(R<0)throw Error('نصف قطر الثنية لا يكون سالبًا.');
  if(G<=0||G>=180)throw Error('زاوية الثنية تكون أكبر من صفر وأقل من 180 درجة.');
  if(F<=0)throw Error('الطول المفرد المقاس يجب أن يكون أكبر من صفر.');
  const rad=G*Math.PI/180,setback=(R+T)*Math.tan(rad/2);
  const ba=2*setback-(A+B-F),neutral=ba/rad,k=(neutral-R)/T;
  if(!isFinite(k)||k<0||k>0.5)throw Error('القياس لا يتفق مع هذه الأبعاد، فراجع الطول أو نصف القطر.');
  return {k,neutral,ba,setback};
}
return {bend,flat,kFactor,fmt};
}));