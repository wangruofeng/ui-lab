var n,u,S,k,d,w=Math.PI/180,D=function(){return n||typeof window<"u"&&(n=window.gsap)&&n.registerPlugin&&n},A=function(t){return Math.round(t*1e4)/1e4};var m=function(t){n=t||D(),u||(S=n.utils.getUnit,k=n.core.getStyleSaver,d=n.core.reverting||function(){},u=1)},M=function(t,s,e,i,r){var p=t._gsap,o=p.get(t,s);this.p=s,this.set=p.set(t,s),this.s=this.val=parseFloat(o),this.u=S(o)||0,this.vel=e||0,this.v=this.vel/r,i||i===0?(this.acc=i,this.a=this.acc/(r*r)):this.acc=this.a=0},Y={version:"3.15.0",name:"physics2D",register:m,init:function(t,s,e){u||m();var i=this,r=+s.angle||0,p=+s.velocity||0,o=+s.acceleration||0,v=s.xProp||"x",h=s.yProp||"y",f=s.accelerationAngle||s.accelerationAngle===0?+s.accelerationAngle:r;i.styles=k&&k(t,s.xProp&&s.xProp!=="x"?s.xProp+","+s.yProp:"transform"),i.target=t,i.tween=e,i.step=0,i.sps=30,s.gravity&&(o=+s.gravity,f=90),r*=w,f*=w,i.fr=1-(+s.friction||0),i._props.push(v,h),i.xp=new M(t,v,Math.cos(r)*p,Math.cos(f)*o,i.sps),i.yp=new M(t,h,Math.sin(r)*p,Math.sin(f)*o,i.sps),i.skipX=i.skipY=0},render:function(t,s){var e=s.xp,i=s.yp,r=s.tween,p=s.target,o=s.step,v=s.sps,h=s.fr,f=s.skipX,X=s.skipY,c=r._from?r._dur-r._time:r._time,y,a,_,P,x,g;if(r._time||!d()){if(h===1)_=c*c*.5,y=e.s+e.vel*c+e.acc*_,a=i.s+i.vel*c+i.acc*_;else{for(c*=v,P=g=(c|0)-o,g<0&&(e.v=e.vel/v,i.v=i.vel/v,e.val=e.s,i.val=i.s,s.step=0,P=g=c|0),x=c%1*h;g--;)e.v+=e.a,i.v+=i.a,e.v*=h,i.v*=h,e.val+=e.v,i.val+=i.v;y=e.val+e.v*x,a=i.val+i.v*x,s.step+=P}f||e.set(p,e.p,A(y)+e.u),X||i.set(p,i.p,A(a)+i.u)}else s.styles.revert()},kill:function(t){this.xp.p===t&&(this.skipX=1),this.yp.p===t&&(this.skipY=1)}};D()&&n.registerPlugin(Y);export{Y as a};
/*! Bundled license information:

gsap/Physics2DPlugin.js:
  (*!
   * Physics2DPlugin 3.15.0
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
