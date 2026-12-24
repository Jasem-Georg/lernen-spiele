/* Солнечная система для младшей школы: сцена на WebGL, без библиотек.
   Орбиты настоящие: элементы JPL (ssd.jpl.nasa.gov/planets/approx_pos.html, 1800–2050),
   поперечники — NASA Planetary Fact Sheet. Положение считается на любую дату.
   Время t — годы от J2000. Плоскость xy — плоскость земной орбиты, z — на север.
   Виды: orbit (удобный масштаб), real (настоящие расстояния), size (размеры в ряд),
   dance (Венера и Земля), fly (полёт вместе с Солнцем). Переход между ними плавный.
   Хвост не копится по кадрам, а каждый раз считается назад по времени: он точен при любой скорости. */
(function () {
  "use strict";

  var stage = document.getElementById("sol-stage");
  if (!stage) return;
  var canvas = document.getElementById("sol-cv"), box = document.getElementById("sol");
  var $ = function (id) { return document.getElementById(id); };
  var RAD = Math.PI / 180, TAU = Math.PI * 2;

  // el: a, e, I, L, долгота перигелия, долгота узла, градусов за век. s — размер в удобном масштабе,
  // d — поперечник в Землях, ax — наклон оси и куда она наклонена, spin — вращение на экране, tail — доля орбиты.
  var P = [
    { id: "mercury", el: [0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593, 149472.67411175], s: 0.42, d: 4879 / 12756, mln: 57.9, ax: [0, 0], spin: 0.04, tail: 0.8, col: [0.86, 0.76, 0.66] },
    { id: "venus", el: [0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255, 58517.81538729], s: 0.64, d: 12104 / 12756, mln: 108.2, ax: [2.6, 30], spin: -0.03, tail: 0.66, col: [1, 0.82, 0.45] },
    { id: "earth", el: [1.00000261, 0.01671123, 0, 100.46457166, 102.93768193, 0, 35999.37244981], s: 0.7, d: 1, mln: 149.6, ax: [23.4, 90], spin: 0.3, tail: 0.58, col: [0.36, 0.66, 1] },
    { id: "mars", el: [1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 19140.30268499], s: 0.52, d: 6792 / 12756, mln: 228, ax: [26.7, 353], spin: 0.29, tail: 0.5, col: [1, 0.45, 0.28] },
    { id: "jupiter", el: [5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, 3034.74612775], s: 2.1, d: 142984 / 12756, mln: 778.5, ax: [2.2, 248], spin: 0.42, tail: 0.3, col: [1, 0.77, 0.55] },
    { id: "saturn", el: [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, 1222.49362201], s: 1.65, d: 120536 / 12756, mln: 1432, ax: [28, 80], spin: 0.4, tail: 0.23, col: [0.98, 0.87, 0.6] },
    { id: "uranus", el: [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.9542763, 74.01692503, 428.48202785], s: 1.2, d: 51118 / 12756, mln: 2867, ax: [82.3, 258], spin: -0.32, tail: 0.17, col: [0.55, 0.95, 0.94] },
    { id: "neptune", el: [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574, 218.45945325], s: 1.15, d: 49528 / 12756, mln: 4515, ax: [28.3, 319], spin: 0.32, tail: 0.13, col: [0.4, 0.55, 1] }
  ];
  var SUN_D = 1392700 / 12756, EARTH = 2, NT = 720, TAB = 512;

  // Таблица орбиты: настоящие координаты через равные доли времени.
  P.forEach(function (p) {
    var a = p.el[0], e = p.el[1], I = p.el[2] * RAD, w = (p.el[4] - p.el[5]) * RAD, O = p.el[5] * RAD;
    var cO = Math.cos(O), sO = Math.sin(O), cw = Math.cos(w), sw = Math.sin(w), cI = Math.cos(I), sI = Math.sin(I);
    p.T = 36000 / p.el[6];
    p.m0 = (p.el[3] - p.el[4]) / 360;
    p.tab = new Float64Array((TAB + 1) * 3);
    for (var k = 0; k <= TAB; k++) {
      var M = TAU * k / TAB, E = M + e * Math.sin(M);
      for (var n = 0; n < 8; n++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
      var x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E);
      p.tab[k * 3] = (cw * cO - sw * sO * cI) * x + (-sw * cO - cw * sO * cI) * y;
      p.tab[k * 3 + 1] = (cw * sO + sw * cO * cI) * x + (-sw * sO + cw * cO * cI) * y;
      p.tab[k * 3 + 2] = sw * sI * x + cw * sI * y;
    }
    var t = p.ax[0] * RAD, z = p.ax[1] * RAD;
    p.A = [Math.sin(t) * Math.cos(z), Math.sin(t) * Math.sin(z), Math.cos(t)];
    p.A0 = p.A; p.A1 = [Math.sin(t) * 0.75, Math.sin(t) * -0.66, Math.cos(t)];
    p.pos = [0, 0, 0]; p.r = 1; p.ang = Math.random() * TAU;
  });
  // Направление полёта Солнца: плоскость орбит наклонена к нему на 60 градусов.
  var V = [0.5 * Math.cos(347 * RAD), 0.5 * Math.sin(347 * RAD), 0.866];

  var LAST = 44.6, K = 15, POW = 0.32, REAL = LAST / 30.07;
  var tmp = [0, 0, 0];
  var FT = 6, DR = 20; // полёт: сколько лет в следе и насколько Солнце уходит за год

  var S = {
    t: (Date.now() / 86400000 + 2440587.5 - 2451545) / 365.25, t0: 0, speed: 1 / 12, play: true, view: "orbit", focus: "",
    real: 0, size: 0, dance: 0, fly: 0,
    yaw: 0.9, pitch: 0.5, dist: 240, tar: [0, 0, 0],
    wyaw: 0.9, wpitch: 0.5, wdist: 120, seen: true, spin: 0
  };
  S.t0 = S.t;

  // В «танце» расстояния верные относительно друг друга, иначе цветок не получится.
  function mapR(a) { return (1 - S.dance) * ((1 - S.real) * K * Math.pow(a, POW) + S.real * REAL * a) + S.dance * K * a; }
  // Место планеты на орбите в координатах сцены.
  function orbitAt(p, t, out) {
    var f = p.m0 + t / p.T; f = (f - Math.floor(f)) * TAB;
    var i = f | 0, g = f - i, T = p.tab, j = i * 3;
    var x = T[j] + (T[j + 3] - T[j]) * g, y = T[j + 1] + (T[j + 4] - T[j + 1]) * g, z = T[j + 2] + (T[j + 5] - T[j + 2]) * g;
    var a = Math.sqrt(x * x + y * y + z * z), k = mapR(a) / a;
    out[0] = x * k; out[1] = y * k; out[2] = z * k;
    return out;
  }

  /* ---------- WebGL ---------- */
  var gl = null, prog = {}, buf = {}, tex = null, W = 1, H = 1, dpr = 1, tall = false;
  var HEAD = "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n";
  // Объёмный шум из одной картинки: зелёный слой — тот же красный со сдвигом на шаг по z.
  // Считать шум формулой нельзя: на Windows такие программы готовятся по 15 секунд.
  var NOISE = "uniform sampler2D nz;float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 u=i.xy+vec2(37.,17.)*mod(i.z,256.)+f.xy;" +
    "vec2 c=texture2D(nz,(u+.5)/256.).rg;return mix(c.x,c.y,f.z);}" +
    "float fb(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}";

  var SRC = {
    star: ["attribute vec4 a;attribute vec4 c;uniform vec3 R,U,B;uniform vec2 F;uniform float px,t;varying vec4 v;" +
      "void main(){vec3 q=vec3(dot(R,a.xyz),dot(U,a.xyz),dot(B,a.xyz));" +
      "gl_Position=q.z<-.01?vec4(q.x*F.x/-q.z,q.y*F.y/-q.z,.99999,1.):vec4(3.,3.,3.,1.);" +
      "gl_PointSize=a.w*px;float tw=a.w>8.?1.:.72+.28*sin(t*(1.+fract(a.x*91.)*2.)+a.y*300.);v=vec4(c.rgb,c.a*tw);}",
    "varying vec4 v;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;float k=1.-d;gl_FragColor=vec4(v.rgb*v.a*k*k,1.);}"],
    dust: ["attribute vec4 a;uniform mat4 M;uniform vec3 off,tar;uniform float px,box;varying float v;" +
      "void main(){vec3 p=mod(a.xyz*box-off,box)-box*.5;gl_Position=M*vec4(p+tar,1.);gl_PointSize=clamp(a.w*px*150./max(gl_Position.w,1.),1.,5.*px);" +
      "vec3 e=abs(p)/(box*.5);v=(1.-max(max(e.x,e.y),e.z))*a.w;}",
    "uniform float al;varying float v;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;gl_FragColor=vec4(vec3(.75,.85,1.)*(1.-d)*v*al,1.);}"],
    belt: ["attribute vec4 a;uniform mat4 M;uniform float t,real,px;varying float v;" +
      "void main(){float n=6.2831853*t/pow(a.x,1.5)+a.y;float r=mix(" + K + ".*pow(a.x," + POW + ")," + REAL.toFixed(5) + "*a.x,real);" +
      "gl_Position=M*vec4(cos(n)*r,sin(n)*r,a.z*r,1.);gl_PointSize=clamp(a.w*px*90./max(gl_Position.w,1.),1.,4.*px);v=a.w;}",
    "uniform float al;varying float v;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.)discard;gl_FragColor=vec4(vec3(.72,.64,.55)*al*(.35+.5*v)*(1.-d*.6),1.);}"],
    line: ["attribute vec3 a;attribute vec4 c;uniform mat4 M;varying vec4 v;void main(){gl_Position=M*vec4(a,1.);v=c;}",
      "varying vec4 v;uniform vec4 k;void main(){gl_FragColor=vec4(v.rgb*v.a*k.rgb*k.a,1.);}"],
    tail: ["attribute vec3 a,b;attribute vec2 s;uniform mat4 M;uniform vec2 vp;uniform float w;uniform vec4 o;varying vec2 v;varying vec3 e;" +
      "void main(){vec4 p=M*vec4(a,1.),q=M*vec4(b,1.);vec2 d=(q.xy*p.w-p.xy*q.w)*vp;float l=length(d);d=l>1e-9?d/l:vec2(1.,0.);" +
      "float g=w*(.25+.75*s.y);p.xy+=vec2(-d.y,d.x)*s.x*g/vp*2.*p.w;gl_Position=p;v=s;e=o.w>0.?(a-o.xyz)/o.w:vec3(9.);}",
    "varying vec2 v;varying vec3 e;uniform vec4 k;void main(){float x=v.x*v.x,f=v.y*v.y;float g=.85*exp(-x*26.)+.28*exp(-x*5.)*(1.-x);" +
      "vec3 c=mix(k.rgb,vec3(1.),.45*exp(-x*40.)*f);gl_FragColor=vec4(c*g*f*k.a*smoothstep(.98,1.3,length(e)),1.);}"],
    glow: ["attribute vec2 a;uniform mat4 M;uniform vec3 R,U,o;uniform float s;varying vec2 v;void main(){v=a;gl_Position=M*vec4(o+(R*a.x+U*a.y)*s,1.);}",
      "varying vec2 v;uniform vec4 k;uniform float sun,t;void main(){float d=length(v);if(d>1.)discard;float g=pow(1.-d,3.);" +
      "if(sun>.5){float an=atan(v.y,v.x);g=pow(1.-d,2.6)*(.86+.09*sin(an*7.+t*.35)+.06*sin(an*13.-t*.5));}gl_FragColor=vec4(k.rgb*g*k.a,1.);}"],
    sun: ["attribute vec2 a;uniform mat4 M;uniform vec3 R,U,o;uniform float s;varying vec2 v;void main(){v=a;gl_Position=M*vec4(o+(R*a.x+U*a.y)*s,1.);}",
      NOISE + "varying vec2 v;uniform vec3 R,U,B;uniform float t,aa,fine;void main(){float d=dot(v,v);if(d>1.-aa)discard;float z=sqrt(1.-d);vec3 n=R*v.x+U*v.y+B*z;" +
      "float q=fb(n*3.*fine+vec3(0.,0.,t*.05)+fb(n*5.*fine-t*.04));float g=fb(n*14.*fine+t*.09);float m=q*.75+g*.45;" +
      "vec3 c=mix(vec3(.93,.3,.03),vec3(1.,.72,.18),smoothstep(.3,.62,m));c=mix(c,vec3(1.,.96,.74),smoothstep(.55,.85,m));" +
      "c*=.9+.2*pow(z,.5);c+=vec3(1.,.42,.08)*pow(1.-z,3.)*.6;gl_FragColor=vec4(c,1.);}"],
    ball: ["attribute vec2 a;uniform mat4 M;uniform vec3 R,U,o;uniform float s;varying vec2 v;void main(){v=a;gl_Position=M*vec4(o+(R*a.x+U*a.y)*s,1.);}",
      NOISE + "varying vec2 v;uniform vec3 R,U,B,L,X,Y,A;uniform float t,aa,amb;uniform sampler2D map;" +
      "void main(){float d=dot(v,v);if(d>1.)discard;float z=sqrt(1.-d);vec3 n=R*v.x+U*v.y+B*z;vec3 p=vec3(dot(n,X),dot(n,Y),dot(n,A));" +
      "float la=p.z;vec3 c;float gl=0.;vec3 rim=vec3(0.);float ld=dot(n,L);" +
      "\n#if KIND<1\n{float q=fb(p*3.5);float k=ns(p*9.);c=mix(vec3(.36,.32,.29),vec3(.75,.68,.6),q*1.15);c*=.8+.35*smoothstep(.62,.7,k)-.3*smoothstep(.74,.82,k);c*=.8+.4*ns(p*26.);}" +
      "\n#elif KIND<2\n{float q=fb(vec3(p.xy*1.6,p.z*4.)+fb(p*3.+t*.02)*1.4);c=mix(vec3(.78,.5,.2),vec3(1.,.92,.68),smoothstep(.25,.75,q));rim=vec3(1.,.8,.4)*.5;}" +
      "\n#elif KIND<3\n{vec2 uv=vec2(atan(p.y,p.x)/6.2831853+.5,.5-asin(clamp(la,-1.,1.))/3.14159265);" +
      "float m=texture2D(map,uv).r+(fb(p*9.)-.48)*.42;float land=smoothstep(.45,.55,m);float al=abs(la);float w=fb(p*4.);" +
      "vec3 sea=mix(vec3(.02,.12,.36),vec3(.04,.32,.56),smoothstep(.2,.5,m));" +
      "vec3 gr=mix(vec3(.1,.36,.12),vec3(.3,.46,.17),w);float des=smoothstep(.16,.13,abs(al-.38))*smoothstep(.36,.56,w);gr=mix(gr,vec3(.8,.66,.4),des);" +
      "gr=mix(gr,vec3(.42,.42,.33),smoothstep(.72,.88,al));c=mix(sea,gr,land);c=mix(c,vec3(.95,.98,1.),smoothstep(.9,.95,al+(w-.5)*.12));" +
      "vec3 hv=normalize(L+B);gl=pow(max(dot(n,hv),0.),40.)*(1.-land)*.55;" +
      "float cl=smoothstep(.5,.74,fb(vec3(p.xy*2.4,p.z*4.2)+vec3(t*.012,0.,t*.006)+fb(p*4.)*.7));c=mix(c,vec3(1.),cl*.85);gl*=1.-cl;rim=vec3(.3,.6,1.)*.9;}" +
      "\n#elif KIND<4\n{float q=fb(p*2.6);c=mix(vec3(.45,.17,.08),vec3(.93,.5,.26),smoothstep(.28,.66,q));c*=.82+.32*fb(p*11.);" +
      "c=mix(c,vec3(.98,.96,.94),smoothstep(.93,.96,abs(la)+(q-.5)*.08));rim=vec3(1.,.55,.35)*.3;}" +
      "\n#elif KIND<5\n{float tb=fb(vec3(p.xy*3.,la*9.)+vec3(t*.02,0.,0.));float y=la+(tb-.5)*.07;float b=.5+.5*sin(y*23.+sin(y*9.)*1.6);" +
      "c=mix(vec3(.63,.38,.22),vec3(.98,.9,.77),smoothstep(.2,.8,b));c=mix(c,vec3(.86,.6,.4),.4*smoothstep(.4,.7,fb(vec3(p.xy*5.,la*26.))));" +
      "c=mix(c,vec3(.62,.55,.5),smoothstep(.7,.95,abs(la))*.7);" +
      "float lo=atan(p.y,p.x);vec2 sp=vec2(lo*.94/.27,(la+.36)/.115);float sd=length(sp);c=mix(c,vec3(1.,.93,.82),smoothstep(1.35,1.,sd)*.7);c=mix(c,mix(vec3(.86,.3,.14),vec3(.72,.2,.1),sin(sd*9.)*.5+.5),smoothstep(1.,.75,sd));}" +
      "\n#elif KIND<6\n{float b=.5+.5*sin(la*30.+sin(la*11.)*2.);c=mix(vec3(.8,.66,.42),vec3(.99,.92,.72),.35+.45*b);c=mix(c,vec3(.7,.6,.42),smoothstep(.75,1.,abs(la))*.6);c*=.95+.1*fb(vec3(p.xy*3.,la*20.));}" +
      "\n#elif KIND<7\n{c=mix(vec3(.33,.68,.74),vec3(.58,.84,.86),smoothstep(-.2,1.,la));c*=.96+.06*sin(la*16.);rim=vec3(.5,1.,1.)*.35;}" +
      "\n#elif KIND<8\n{float q=fb(vec3(p.xy*2.,la*7.));c=mix(vec3(.16,.3,.78),vec3(.42,.62,.98),q);c=mix(c,vec3(.9,.95,1.),.65*smoothstep(.62,.76,fb(vec3(p.xy*2.5,la*17.)+3.)));rim=vec3(.35,.55,1.)*.5;}" +
      "\n#else\n{float q=fb(p*2.2+4.);c=mix(vec3(.36,.36,.38),vec3(.83,.82,.79),smoothstep(.36,.58,q));c*=.85+.3*ns(p*18.);}\n#endif\n" +
      "float li=smoothstep(-.12,.35,ld)*(.55+.55*max(ld,0.));" +
      // Тень колец на Сатурне.
      "\n#if KIND==5\n{float lz=dot(L,A);if(abs(lz)>.02){vec3 l=vec3(dot(L,X),dot(L,Y),lz);float k=-p.z/lz;if(k>0.){float rr=length(p+l*k);li*=1.-.55*smoothstep(1.5,1.56,rr)*smoothstep(2.28,2.24,rr);}}}\n#endif\n" +
      "vec3 o=c*(amb+li)+gl*li+rim*pow(1.-z,2.6)*(amb+li);gl_FragColor=vec4(o,smoothstep(0.,aa,1.-sqrt(d)));}"],
    ring: ["attribute vec2 a;uniform mat4 M;uniform vec3 X,Y,o;uniform float s;varying vec2 v;void main(){v=a*2.35;gl_Position=M*vec4(o+(X*v.x+Y*v.y)*s,1.);}",
      NOISE + "varying vec2 v;uniform vec3 X,Y,A,L;uniform float amb;void main(){float r=length(v);if(r<1.24||r>2.28)discard;" +
      "float g=.55+.45*ns(vec3(r*42.,1.,2.));g*=.75+.4*ns(vec3(r*130.,5.,2.));" +
      "float a=r<1.53?.22*smoothstep(1.24,1.32,r):r<1.95?.92:r<2.03?.05:.66;a*=smoothstep(2.28,2.255,r);if(r>2.2&&r<2.215)a*=.2;" +
      "vec3 p=X*v.x+Y*v.y;float k=dot(p,L);float sh=k<0.?smoothstep(.96,1.03,length(p-L*k)):1.;" +
      "vec3 c=mix(vec3(.62,.52,.39),vec3(1.,.93,.78),g);gl_FragColor=vec4(c*(amb+sh*.95),a*(.55+.45*g));}"]
  };

  // Готовятся все сразу и в фоне, страница при этом не замирает.
  function compile(src, def) {
    var pr = gl.createProgram();
    [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach(function (type, i) {
      var sh = gl.createShader(type);
      gl.shaderSource(sh, (i ? HEAD + (def || "") : "precision highp float;\n") + src[i]);
      gl.compileShader(sh); gl.attachShader(pr, sh);
    });
    gl.linkProgram(pr);
    return pr;
  }
  function ready(pr) {
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS) && !gl.isContextLost())
      throw new Error(gl.getProgramInfoLog(pr) + gl.getAttachedShaders(pr).map(function (x) { return gl.getShaderInfoLog(x); }).join());
    var o = { p: pr, u: {}, a: {} }, i, n, inf;
    n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS) || 0;
    for (i = 0; i < n; i++) { inf = gl.getActiveUniform(pr, i); o.u[inf.name] = gl.getUniformLocation(pr, inf.name); }
    n = gl.getProgramParameter(pr, gl.ACTIVE_ATTRIBUTES) || 0;
    for (i = 0; i < n; i++) { inf = gl.getActiveAttrib(pr, i); o.a[inf.name] = gl.getAttribLocation(pr, inf.name); }
    gl.useProgram(pr);
    if (o.u.nz) gl.uniform1i(o.u.nz, 1);
    return o;
  }
  function buffer(data, dyn) {
    var b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, dyn ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW);
    return b;
  }
  // Свой счётчик случайных чисел: небо каждый раз одно и то же.
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function gauss() { return (rnd() + rnd() + rnd() + rnd() - 2) * 0.9; }

  function sky() {
    seed = 7;
    var out = [], i, b;
    function add(d, size, col, al) {
      var l = Math.hypot(d[0], d[1], d[2]);
      out.push(d[0] / l, d[1] / l, d[2] / l, size, col[0], col[1], col[2], al);
    }
    // Млечный Путь: полюс и центр Галактики в координатах земной орбиты.
    var n = [-0.868, 0, 0.497], c = [-0.0556, -0.9939, -0.0958];
    var m = [n[1] * c[2] - n[2] * c[1], n[2] * c[0] - n[0] * c[2], n[0] * c[1] - n[1] * c[0]];
    function milky(w) {
      var f = rnd() < 0.55 ? gauss() * 1.1 : rnd() * TAU, h = gauss() * w * (1 + 0.6 * Math.exp(-f * f));
      return [0, 1, 2].map(function (k) { return c[k] * Math.cos(f) + m[k] * Math.sin(f) + n[k] * h; });
    }
    for (i = 0; i < 520; i++) add(milky(0.12), 130 + rnd() * 170, rnd() < 0.5 ? [0.55, 0.5, 0.75] : [0.85, 0.62, 0.45], 0.008 + rnd() * 0.012);
    for (i = 0; i < 2600; i++) add(milky(0.2), 1.3 + rnd() * 1.1, [0.85, 0.88, 1], 0.2 + rnd() * 0.5);
    for (i = 0; i < 1500; i++) {
      b = Math.pow(rnd(), 7);
      add([gauss(), gauss(), gauss()], 1.9 + b * 4, [[1, 0.8, 0.62], [0.72, 0.84, 1], [1, 1, 1], [1, 0.95, 0.82]][(rnd() * 4) | 0], 0.3 + 0.7 * Math.max(b, rnd() * 0.5));
    }
    return new Float32Array(out);
  }

  // Карта суши от руки: материки узнаваемы, берег дорисовывает шум в шейдере.
  function earthMap() {
    var c = document.createElement("canvas"); c.width = 512; c.height = 256;
    var g = c.getContext("2d");
    g.fillStyle = "#000"; g.fillRect(0, 0, 512, 256);
    function poly(list, color) {
      g.fillStyle = color || "#fff";
      [-360, 0].forEach(function (o) {
        g.beginPath();
        for (var i = 0; i < list.length; i += 2) g.lineTo((list[i] + 180 + o) / 360 * 512, (90 - list[i + 1]) / 180 * 256);
        g.fill();
      });
    }
    g.filter = "blur(1.6px)";
    poly([-168, 66, -156, 71, -125, 70, -95, 71, -82, 73, -85, 67, -95, 60, -92, 57, -82, 55, -79, 52, -78, 58, -77, 62, -65, 59, -56, 52, -65, 45, -70, 42, -76, 35, -81, 31, -80, 25, -83, 29, -90, 30, -97, 27, -97, 21, -91, 18, -87, 21, -88, 16, -83, 14, -82, 9, -78, 8, -85, 10, -95, 16, -105, 20, -110, 25, -114, 31, -118, 34, -124, 40, -124, 48, -133, 56, -150, 60, -162, 55, -158, 60, -166, 62]);
    poly([-80, 74, -65, 82, -80, 82, -115, 76, -100, 73]); poly([-78, 73, -62, 67, -68, 63, -76, 65]);
    poly([-55, 82, -30, 83, -20, 75, -25, 70, -42, 60, -52, 66, -58, 76]);
    poly([-84, 22, -75, 20, -69, 18, -77, 21]); poly([-24, 66, -14, 66, -18, 63]);
    poly([-78, 8, -72, 12, -62, 10, -50, 1, -35, -6, -39, -16, -48, -26, -57, -36, -65, -42, -68, -54, -74, -50, -73, -38, -70, -18, -81, -5, -78, 2]);
    poly([-6, 35, 10, 37, 20, 32, 32, 31, 37, 21, 43, 12, 51, 12, 42, -2, 40, -12, 35, -20, 32, -28, 20, -35, 13, -22, 13, -8, 9, 4, -8, 5, -16, 13, -16, 21, -10, 30]);
    poly([-9, 37, -9, 43, -2, 44, -4, 48, 3, 51, 8, 54, 8, 57, 5, 60, 14, 67, 25, 71, 40, 67, 60, 69, 70, 73, 100, 78, 115, 74, 140, 73, 170, 70, 190, 66, 178, 62, 163, 60, 157, 51, 155, 58, 140, 54, 140, 48, 130, 42, 129, 35, 126, 38, 121, 39, 122, 31, 117, 23, 109, 20, 108, 11, 104, 9, 103, 2, 98, 10, 94, 17, 88, 22, 80, 15, 78, 8, 73, 18, 67, 25, 57, 26, 50, 30, 56, 25, 59, 22, 52, 16, 44, 13, 35, 28, 36, 36, 27, 37, 24, 37, 20, 40, 13, 45, 18, 40, 16, 38, 11, 43, 9, 44, 3, 42, -1, 37]);
    poly([-6, 50, 1, 51, 0, 54, -3, 58, -6, 57, -3, 54]); poly([131, 32, 140, 35, 142, 43, 145, 44, 141, 45, 137, 37]);
    poly([114, -22, 122, -18, 130, -12, 137, -15, 142, -11, 146, -19, 153, -27, 149, -38, 140, -37, 130, -32, 115, -34]);
    poly([131, -1, 141, -3, 150, -10, 140, -8]); poly([109, 1, 117, 7, 117, -4, 111, -3]); poly([95, 6, 106, -4, 104, -6]); poly([105, -6, 115, -8, 107, -8]);
    poly([44, -20, 50, -14, 47, -25]); poly([167, -46, 178, -38, 173, -35, 172, -43]); poly([121, 18, 126, 7, 121, 13]);
    poly([-180, -72, -120, -73, -60, -66, -20, -72, 40, -68, 110, -66, 170, -72, 180, -90, -180, -90]); poly([180, -72, 180, -90, 185, -90]);
    poly([18, 55, 23, 60, 23, 65, 18, 61], "#000"); poly([28, 42, 34, 46, 41, 42, 35, 41], "#000"); poly([49, 46, 53, 45, 53, 37, 50, 38], "#000");
    return c;
  }

  var TS = 8, tailData = new Float32Array(NT * 2 * TS), danceN = 960, danceData = new Float32Array(danceN * 2 * 7);
  var orbData = P.map(function () { return new Float32Array(257 * 7); }), orbKey = null;

  function noiseMap() {
    var n = 256, r = new Uint8Array(n * n), d = new Uint8Array(n * n * 4), x, y;
    seed = 11;
    for (x = 0; x < r.length; x++) r[x] = rnd() * 256;
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
      d[(y * n + x) * 4] = r[y * n + x];
      d[(y * n + x) * 4 + 1] = r[((y + 17) % n) * n + (x + 37) % n];
      d[(y * n + x) * 4 + 3] = 255;
    }
    return d;
  }

  function init(done) {
    var ext = gl.getExtension("KHR_parallel_shader_compile"), wait = [];
    Object.keys(SRC).forEach(function (k) {
      if (k !== "ball") wait.push([k, compile(SRC[k])]);
      else for (var i = 0; i < 9; i++) wait.push([k + i, compile(SRC[k], "#define KIND " + i + "\n")]);
    });
    (function look() {
      if (gl.isContextLost()) return;
      while (wait.length && (!ext || gl.getProgramParameter(wait[0][1], ext.COMPLETION_STATUS_KHR))) {
        var w = wait.shift(); prog[w[0]] = ready(w[1]);
        if (!ext) break;
      }
      if (wait.length) setTimeout(look, 15); else done();
    })();
    var nt = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, nt);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 256, 256, 0, gl.RGBA, gl.UNSIGNED_BYTE, noiseMap());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.activeTexture(gl.TEXTURE0);
    var st = sky(); buf.star = buffer(st); buf.starN = st.length / 8;
    var i, d = [];
    for (i = 0; i < 900; i++) d.push(rnd(), rnd(), rnd(), 0.4 + rnd() * 0.9);
    buf.dust = buffer(new Float32Array(d));
    d = [];
    for (i = 0; i < 1600; i++) d.push(2.72 + gauss() * 0.36, rnd() * TAU, gauss() * 0.045, 0.4 + rnd() * rnd());
    buf.belt = buffer(new Float32Array(d));
    buf.quad = buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    buf.tail = buffer(tailData, true); buf.dance = buffer(danceData, true);
    buf.orb = orbData.map(function (o) { return buffer(o, true); }); orbKey = null;
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, earthMap());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.clearColor(0.008, 0.012, 0.035, 1);
    gl.enable(gl.BLEND);
  }

  var enabled = [];
  function use(p, b, stride, attrs) {
    gl.useProgram(p.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    enabled.forEach(function (l) { gl.disableVertexAttribArray(l); });
    enabled = [];
    attrs.forEach(function (a) {
      var l = p.a[a[0]];
      if (l == null) return;
      gl.enableVertexAttribArray(l); enabled.push(l);
      gl.vertexAttribPointer(l, a[1], gl.FLOAT, false, stride * 4, a[2] * 4);
    });
  }

  /* ---------- камера ---------- */
  var cam = { R: [], U: [], B: [], M: new Float32Array(16), F: [1, 1] };
  var TAN = Math.tan(20 * RAD);
  function camera() {
    var cy = Math.cos(S.yaw), sy = Math.sin(S.yaw), cp = Math.cos(S.pitch), sp = Math.sin(S.pitch), D = S.dist, T = S.tar;
    var R = cam.R = [-sy, cy, 0], U = cam.U = [-sp * cy, -sp * sy, cp], B = cam.B = [cp * cy, cp * sy, sp];
    var fy = 1 / TAN, fx = fy * H / W, n = D * 0.02, f = D * 2 + 700, a = (f + n) / (n - f), b = 2 * f * n / (n - f), M = cam.M, i;
    cam.F = [fx, fy];
    var tr = -(R[0] * T[0] + R[1] * T[1] + R[2] * T[2]), tu = -(U[0] * T[0] + U[1] * T[1] + U[2] * T[2]), tb = -(B[0] * T[0] + B[1] * T[1] + B[2] * T[2]) - D;
    for (i = 0; i < 3; i++) { M[i * 4] = fx * R[i]; M[i * 4 + 1] = fy * U[i]; M[i * 4 + 2] = a * B[i]; M[i * 4 + 3] = -B[i]; }
    M[12] = fx * tr; M[13] = fy * tu; M[14] = a * tb + b; M[15] = -tb;
  }
  function wOf(p) { var M = cam.M; return M[3] * p[0] + M[7] * p[1] + M[11] * p[2] + M[15]; }
  function screen(p) {
    var M = cam.M, w = wOf(p);
    return { w: w, x: ((M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12]) / w * 0.5 + 0.5) * W / dpr, y: (0.5 - (M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13]) / w * 0.5) * H / dpr };
  }
  function pxSize(w) { return w * TAN * 2 / (H / dpr); } // сколько единиц сцены в одном пикселе
  function fit(r, v) { return r / (TAN * Math.min(1, (v || 1) * W / H)); }

  /* ---------- размеры в ряд ---------- */
  var row = [], rowLen = 0;
  function layout() {
    var x = 0, gap = tall ? 5 : 6.5;
    row = P.map(function (p) {
      var half = p.id === "saturn" && !tall ? p.d / 2 * 2.3 : p.d / 2;
      half = Math.max(half, 0.6);
      x += half; var c = x; x += half + gap; return c;
    });
    rowLen = x - gap;
  }
  function rowPos(i) { var c = row[i] - rowLen / 2 + 3; return tall ? [0, 0, -c] : [0, c, 0]; }

  function home() {
    var v = S.view;
    S.wyaw = v === "fly" ? -1.8 : v === "size" || v === "dance" ? 0 : 0.9;
    S.wpitch = v === "size" ? 0 : v === "dance" ? 1.5 : v === "fly" ? 0.42 : tall ? 0.95 : 0.52;
    S.wdist = v === "size" ? Math.max(rowLen * 0.56 / (tall ? TAN : TAN * W / H), 27 / (TAN * W / H))
      : v === "dance" ? fit(17.5) : v === "fly" ? (tall ? 285 : 205) : fit(tall ? 47 : 37);
    var full = Math.round((S.yaw - S.wyaw) / TAU);
    S.wyaw += full * TAU;
  }

  /* ---------- кадр ---------- */
  var sunR = 4, moon = { pos: [0, 0, 0], r: 0, A: [0, 0, 1], ang: 0 }, clock = 0;
  function ease(cur, to, k) { return Math.abs(to - cur) < 1e-4 ? to : cur + (to - cur) * k; }

  function step(dt) {
    if (S.play) { S.t += S.speed * dt; clock += dt; }
    var k = 1 - Math.exp(-dt * 2.6);
    S.real = ease(S.real, S.view === "real" ? 1 : 0, k);
    S.size = ease(S.size, S.view === "size" ? 1 : 0, k);
    S.dance = ease(S.dance, S.view === "dance" ? 1 : 0, k);
    S.fly = ease(S.fly, S.view === "fly" ? 1 : 0, k);
    var q = S.size;
    P.forEach(function (p, i) {
      orbitAt(p, S.t, p.pos);
      p.base = p.s * (1 - S.real) + 0.03 * S.real * Math.sqrt(p.d);
      p.r = p.base * (1 - q) + p.d / 2 * q;
      if (q) { var c = rowPos(i); for (var n = 0; n < 3; n++) p.pos[n] += (c[n] - p.pos[n]) * q; }
      p.A = q > 0.5 ? p.A1 : p.A0;
      if (S.play || q > 0.5) p.ang += p.spin * dt;
    });
    sunR = ((4 - 2.6 * S.dance) * (1 - S.real) + 0.09 * S.real) * (1 - q) + SUN_D / 2 * q;
    var sc = rowLen / 2 + SUN_D / 2 + 1;
    S.sun = tall ? [0, 0, sc * q] : [0, -sc * q, 0];
    var foc = S.focus === "sun" ? { pos: S.sun, r: sunR } : P.filter(function (p) { return p.id === S.focus; })[0];
    var goal = foc ? foc.pos : S.view === "fly" ? V.map(function (v) { return v * -38; }) : [0, 0, 0], kk = S.lock ? 1 : k * 1.4;
    var dd = Math.hypot(goal[0] - S.tar[0], goal[1] - S.tar[1], goal[2] - S.tar[2]);
    if (foc && S.focus !== "sun" && dd < S.dist * 0.02) S.lock = true;
    kk = S.lock ? 1 : Math.min(1, kk);
    for (var n = 0; n < 3; n++) S.tar[n] += (goal[n] - S.tar[n]) * kk;
    if (S.play && !drag && S.view !== "size" && S.view !== "dance") S.wyaw += dt * 0.022;
    if (foc && S.focus !== "sun" && S.play && q < 0.5 && S.speed / foc.T < 0.2) { var tw = TAU * S.speed * dt / foc.T; S.wyaw += tw; S.yaw += tw; }
    S.yaw += (S.wyaw - S.yaw) * Math.min(1, k * 2.2);
    S.pitch += (S.wpitch - S.pitch) * Math.min(1, k * 2.2);
    S.dist *= Math.pow(S.wdist / S.dist, Math.min(1, k * 1.5));
    // Луна видна у Земли, пока время идёт не слишком быстро.
    var e = P[EARTH], f = TAU * S.t * 365.25 / 27.3217 + 2.2, mr = e.r * 2.9;
    moon.r = e.r * 0.2724; moon.f = f; moon.o = mr;
    moon.vis = (1 - q) * (S.speed > 0.3 ? 0 : 1) * (1 - S.dance) * (1 - S.fly);
    moon.pos = [e.pos[0] + Math.cos(f) * mr, e.pos[1] + Math.sin(f) * mr, e.pos[2] + Math.sin(f) * mr * 0.09];
    moon.ang = f + Math.PI;
  }

  function orbits() {
    var key = S.real.toFixed(4) + S.dance.toFixed(4);
    if (key === orbKey) return;
    orbKey = key;
    P.forEach(function (p, i) {
      var o = orbData[i];
      for (var k = 0; k <= 256; k++) {
        orbitAt(p, (k / 256 - p.m0) * p.T + (k === 256 ? -1e-9 * p.T : 0), tmp);
        o[k * 7] = tmp[0]; o[k * 7 + 1] = tmp[1]; o[k * 7 + 2] = tmp[2];
        o[k * 7 + 3] = p.col[0]; o[k * 7 + 4] = p.col[1]; o[k * 7 + 5] = p.col[2]; o[k * 7 + 6] = 1;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, buf.orb[i]);
      gl.bufferData(gl.ARRAY_BUFFER, o, gl.DYNAMIC_DRAW);
    });
  }

  // Лента хвоста: at(возраст 0..1, куда) даёт точку следа.
  function ribbon(n, at, col, al, width) {
    var d = tailData, j, k, q = [0, 0, 0], prev = [0, 0, 0];
    at(0, prev);
    for (k = 0; k < n; k++) {
      var next = k + 1 < n;
      if (next) at((k + 1) / (n - 1), q);
      var a = 1 - k / (n - 1);
      for (j = 0; j < 2; j++) {
        var o = (k * 2 + j) * TS;
        d[o] = prev[0]; d[o + 1] = prev[1]; d[o + 2] = prev[2];
        if (next) { d[o + 3] = q[0]; d[o + 4] = q[1]; d[o + 5] = q[2]; }
        else { d[o + 3] = 2 * prev[0] - S.pp[0]; d[o + 4] = 2 * prev[1] - S.pp[1]; d[o + 5] = 2 * prev[2] - S.pp[2]; }
        d[o + 6] = j ? 1 : -1; d[o + 7] = a;
      }
      S.pp = [prev[0], prev[1], prev[2]];
      if (next) { prev[0] = q[0]; prev[1] = q[1]; prev[2] = q[2]; }
    }
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, d.subarray(0, n * 2 * TS));
    gl.uniform4f(prog.tail.u.k, col[0], col[1], col[2], al);
    gl.uniform1f(prog.tail.u.w, width * dpr);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, n * 2);
  }

  function hue(h) {
    return [0, 2 / 3, 1 / 3].map(function (o) { var x = Math.abs(((h + o) % 1) * 6 - 3) - 1; return 0.3 + 0.7 * Math.max(0, Math.min(1, x)); });
  }

  function bill(p, o, s) {
    use(p, buf.quad, 2, [["a", 2, 0]]);
    var u = p.u, c = cam;
    gl.uniformMatrix4fv(u.M, false, c.M);
    if (u.R) gl.uniform3fv(u.R, c.R); if (u.U) gl.uniform3fv(u.U, c.U); if (u.B) gl.uniform3fv(u.B, c.B);
    gl.uniform3fv(u.o, o); gl.uniform1f(u.s, s);
    return u;
  }

  function frameOf(A, ang) {
    var h = Math.abs(A[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0];
    var y = [A[1] * h[2] - A[2] * h[1], A[2] * h[0] - A[0] * h[2], A[0] * h[1] - A[1] * h[0]], l = Math.hypot(y[0], y[1], y[2]);
    y = y.map(function (v) { return v / l; });
    var x = [y[1] * A[2] - y[2] * A[1], y[2] * A[0] - y[0] * A[2], y[0] * A[1] - y[1] * A[0]], c = Math.cos(ang), s = Math.sin(ang);
    return [x.map(function (v, i) { return v * c + y[i] * s; }), y.map(function (v, i) { return v * c - x[i] * s; })];
  }

  function light(pos) {
    var a = cam, q = S.size, l = Math.hypot(pos[0], pos[1], pos[2]) || 1, o = [], i;
    for (i = 0; i < 3; i++) o[i] = -pos[i] / l * (1 - q) + (-0.55 * a.R[i] + 0.35 * a.U[i] + 0.75 * a.B[i]) * q;
    l = Math.hypot(o[0], o[1], o[2]) || 1;
    return o.map(function (v) { return v / l; });
  }

  function ball(b, kind) {
    var w = wOf(b.pos);
    if (w <= 0) return;
    var px = pxSize(w), s = Math.max(b.r, px * (kind === 8 ? 1.1 : 2.3));
    // Кто пролетает между камерой и выбранной планетой, тот сжимается и не заслоняет её.
    if (S.focus && b.id && b.id !== S.focus && S.size < 0.5) s *= Math.max(0, Math.min(1, (w / S.dist - 0.55) / 0.35));
    b.scr = s / px; b.show = s;
    if (s <= 0) return;
    var L = light(b.pos), fr = frameOf(b.A, b.ang), u = bill(prog["ball" + kind], b.pos, s), amb = 0.08 + 0.08 * S.size + 0.34 * Math.max(0, Math.min(1, (90 - b.scr) / 60)) * (1 - S.size);
    gl.uniform3fv(u.L, L); gl.uniform3fv(u.X, fr[0]); gl.uniform3fv(u.Y, fr[1]); gl.uniform3fv(u.A, b.A);
    gl.uniform1f(u.t, clock % 5000); gl.uniform1f(u.amb, amb); gl.uniform1f(u.aa, Math.min(0.5, 1.6 / (b.scr * dpr)));
    gl.uniform1i(u.map, 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (kind === 5) {
      use(prog.ring, buf.quad, 2, [["a", 2, 0]]);
      u = prog.ring.u;
      gl.uniformMatrix4fv(u.M, false, cam.M); gl.uniform3fv(u.o, b.pos); gl.uniform1f(u.s, s);
      gl.uniform3fv(u.X, fr[0]); gl.uniform3fv(u.Y, fr[1]); gl.uniform3fv(u.L, L); gl.uniform1f(u.amb, amb);
      gl.depthMask(false); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.depthMask(true);
    }
  }

  function draw() {
    var i, u, orb = 1 - S.size, fly = S.fly;
    camera(); orbits();
    gl.viewport(0, 0, W, H);
    gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE);

    use(prog.star, buf.star, 8, [["a", 4, 0], ["c", 4, 4]]); u = prog.star.u;
    gl.uniform3fv(u.R, cam.R); gl.uniform3fv(u.U, cam.U); gl.uniform3fv(u.B, cam.B); gl.uniform2fv(u.F, cam.F);
    gl.uniform1f(u.px, dpr); gl.uniform1f(u.t, clock % 5000);
    gl.drawArrays(gl.POINTS, 0, buf.starN);

    // Сначала тела: они закрывают собой хвосты и орбиты позади.
    gl.enable(gl.DEPTH_TEST); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    var sw = wOf(S.sun), sp = pxSize(Math.max(sw, 1e-6)), sr = Math.max(sunR, sp * 5);
    S.sunPx = sr / sp;
    if (sw > 0) {
      u = bill(prog.sun, S.sun, sr);
      gl.uniform1f(u.t, clock % 5000); gl.uniform1f(u.aa, Math.min(0.5, 1.6 / (S.sunPx * dpr))); gl.uniform1f(u.fine, 1 + S.size * 3);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    P.map(function (p, n) { return [wOf(p.pos), p, n]; }).sort(function (a, b) { return b[0] - a[0]; })
      .forEach(function (r) { ball(r[1], r[2]); });
    if (moon.vis && P[EARTH].scr > 5) ball(moon, 8);

    gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE);
    if (sw > 0) {
      u = bill(prog.glow, S.sun, S.size > 0.5 ? sr * 1.25 : Math.max(sr * 4.2, sp * 34));
      gl.uniform4f(u.k, 1, 0.58, 0.2, 0.95 - 0.5 * S.size); gl.uniform1f(u.sun, 1); gl.uniform1f(u.t, clock % 5000);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    P.forEach(function (p, n) {
      var w = wOf(p.pos), near = Math.max(0, Math.min(1, (26 - (p.scr || 0)) / 20)), dim = S.dance && n !== 1 && n !== 2 ? 1 - S.dance * 0.8 : 1;
      if (w <= 0 || near * orb <= 0) return;
      u = bill(prog.glow, p.pos, Math.max(p.show * 2.4, pxSize(w) * 11));
      gl.uniform4f(u.k, p.col[0], p.col[1], p.col[2], 0.6 * near * orb * dim); gl.uniform1f(u.sun, 0); gl.uniform1f(u.t, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });

    if (orb > 0.01) {
      P.forEach(function (p, n) {
        use(prog.line, buf.orb[n], 7, [["a", 3, 0], ["c", 4, 3]]);
        gl.uniformMatrix4fv(prog.line.u.M, false, cam.M);
        var al = (0.2 + (S.focus === p.id ? 0.15 : 0)) * orb * (1 - 0.6 * fly) * (n === 1 || n === 2 ? 1 : 1 - 0.75 * S.dance);
        gl.uniform4f(prog.line.u.k, 1, 1, 1, al);
        gl.drawArrays(gl.LINE_STRIP, 0, 257);
      });
      use(prog.belt, buf.belt, 4, [["a", 4, 0]]); u = prog.belt.u;
      gl.uniformMatrix4fv(u.M, false, cam.M); gl.uniform1f(u.t, S.t); gl.uniform1f(u.real, S.real); gl.uniform1f(u.px, dpr);
      gl.uniform1f(u.al, 0.75 * orb * (1 - S.dance) * (1 - 0.8 * fly));
      gl.drawArrays(gl.POINTS, 0, 1600);

      if (S.dance > 0.01) dance();

      use(prog.tail, buf.tail, TS, [["a", 3, 0], ["b", 3, 3], ["s", 2, 6]]); u = prog.tail.u;
      gl.uniformMatrix4fv(u.M, false, cam.M); gl.uniform2f(u.vp, W, H);
      P.forEach(function (p, n) {
        var len = p.tail * p.T * (1 - fly) + FT * fly, cnt = fly > 0.01 ? Math.min(NT, Math.max(160, Math.ceil(FT / p.T * 20))) : 150;
        var al = orb * (n === 1 || n === 2 ? 1 : 1 - 0.75 * S.dance) * (1 - fly * [0.72, 0.6, 0.15, 0.3, 0, 0, 0, 0][n]);
        gl.uniform4f(u.o, p.pos[0], p.pos[1], p.pos[2], p.scr > 4 ? p.show : 0);
        ribbon(cnt, function (a, out) {
          // Ближе к планете точки гуще, поэтому изгиб у головы гладкий.
          var age = (fly > 0.01 ? a : a * (0.35 + 0.65 * a)) * len;
          orbitAt(p, S.t - age, out);
          if (fly) { var s = DR * age * fly; out[0] -= V[0] * s; out[1] -= V[1] * s; out[2] -= V[2] * s; }
        }, p.col, al, (n > 3 && !S.real ? 17 : 14) - (n < 2 ? 6 * fly : 0));
      });
      gl.uniform4f(u.o, 0, 0, 0, sunR);
      if (fly > 0.01) ribbon(40, function (a, out) { var s = FT * DR * a * fly; out[0] = -V[0] * s; out[1] = -V[1] * s; out[2] = -V[2] * s; }, [1, 0.7, 0.25], fly, 34);
      gl.uniform4f(u.o, moon.pos[0], moon.pos[1], moon.pos[2], moon.show || 0);
      if (moon.vis && P[EARTH].scr > 9) ribbon(70, function (a, out) {
        var f = moon.f - a * 4.4, e = P[EARTH].pos;
        out[0] = e[0] + Math.cos(f) * moon.o; out[1] = e[1] + Math.sin(f) * moon.o; out[2] = e[2] + Math.sin(f) * moon.o * 0.09;
      }, [0.8, 0.84, 0.92], 0.75 * moon.vis, 9);
    }
    if (fly > 0.01) {
      use(prog.dust, buf.dust, 4, [["a", 4, 0]]); u = prog.dust.u;
      var bx = 380, o = [0, 1, 2].map(function (c) { var x = (V[c] * DR * (S.t - S.t0)) % bx; return x < 0 ? x + bx : x; });
      gl.uniformMatrix4fv(u.M, false, cam.M); gl.uniform3fv(u.off, o); gl.uniform3fv(u.tar, [0, 0, 0]); gl.uniform1f(u.px, dpr); gl.uniform1f(u.box, bx); gl.uniform1f(u.al, fly);
      gl.drawArrays(gl.POINTS, 0, 900);
    }
    gl.depthMask(true);
  }

  // Линия Венера — Земля каждые три дня за последние восемь лет.
  function dance() {
    var dt = 8 / danceN, end = Math.floor(S.t / dt), first = Math.ceil(S.danceFrom / dt), n = Math.max(0, Math.min(danceN, end - first)), d = danceData, a = [0, 0, 0], i, o = 0;
    for (i = 0; i < n; i++) {
      var k = end - i, c = hue((((k % danceN) + danceN) % danceN) / danceN), al = 0.17 * Math.min(1, (danceN - i) / 90) + (i < 4 ? 0.3 : 0);
      [1, 2].forEach(function (j) {
        orbitAt(P[j], k * dt, a);
        d[o++] = a[0]; d[o++] = a[1]; d[o++] = a[2]; d[o++] = c[0]; d[o++] = c[1]; d[o++] = c[2]; d[o++] = al;
      });
    }
    if (!n) return;
    use(prog.line, buf.dance, 7, [["a", 3, 0], ["c", 4, 3]]);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, d.subarray(0, o));
    gl.uniformMatrix4fv(prog.line.u.M, false, cam.M); gl.uniform4f(prog.line.u.k, 1, 1, 1, S.dance);
    gl.drawArrays(gl.LINES, 0, n * 2);
  }

  /* ---------- подписи, числа, кнопки ---------- */
  var lang = document.documentElement.lang, NUM = { uk: "uk", ru: "ru", de: "de", en: "en", tr: "tr" }[lang] || "en";
  function num(n, dig) { return n.toLocaleString(NUM, { maximumFractionDigits: dig || 0 }); }
  var bodies = [{ id: "sun", col: [1, 0.75, 0.3] }].concat(P), tags = {}, laps = {}, chips = {};
  var hold = $("sol-tags"), list = $("sol-chips");
  bodies.forEach(function (b) {
    var t = document.createElement("span");
    t.className = "sol-tag"; t.textContent = tr("sol.n." + b.id); hold.appendChild(t); tags[b.id] = t;
    var c = document.createElement("button"), dot = document.createElement("i"), nm = document.createElement("span");
    c.type = "button"; c.setAttribute("aria-pressed", "false"); c.dataset.body = b.id;
    dot.style.background = "rgb(" + b.col.map(function (v) { return Math.round(v * 255); }).join(",") + ")";
    nm.textContent = tr("sol.n." + b.id);
    c.appendChild(dot); c.appendChild(nm);
    if (b.id !== "sun") { var l = document.createElement("b"); l.textContent = "0"; c.appendChild(l); laps[b.id] = l; }
    c.addEventListener("click", function () { focus(S.focus === b.id ? "" : b.id); });
    list.appendChild(c); chips[b.id] = c;
  });

  function overlay() {
    var used = [], all = [["sun", S.sun, S.sunPx]].concat(P.map(function (p) { return [p.id, p.pos, p.scr || 0]; }));
    // Выбранная планета первой, потом от внешних к внутренним: тесные подписи прячутся.
    all.sort(function (a, b) { return (b[0] === S.focus) - (a[0] === S.focus) || (S.real > 0.5 ? all.indexOf(b) - all.indexOf(a) : 0); });
    var front = null, fp = all.filter(function (r) { return r[0] === S.focus; })[0];
    if (fp && fp[2] > 24) { front = screen(fp[1]); front.r = fp[2] * (S.focus === "saturn" ? 1.6 : 1); }
    all.forEach(function (r) {
      var t = tags[r[0]], q = screen(r[1]), wd = t.w || (t.w = t.offsetWidth), ok = q.w > 0, y, x;
      if (r[0] === "sun" && S.size > 0.5) { x = tall ? W / dpr / 2 : wd / 2 + 10; y = tall ? 16 : H / dpr / 2; }
      else if (tall && S.size > 0.5) { x = q.x + r[2] * (r[0] === "saturn" ? 2.3 : 1) + 8 + wd / 2; if (x + wd / 2 > W / dpr) { x = q.x; } y = q.y - 9; }
      else { x = q.x; y = q.y + Math.min(r[2], 400) + 5; }
      if (S.dance > 0.5 && ["sun", "venus", "earth"].indexOf(r[0]) < 0) ok = false;
      if (ok && (x < -wd || x > W / dpr + wd || y < 0 || y > H / dpr - 14)) ok = false;
      // Планета закрывает собой и подписи тех, кто за ней.
      if (ok && front && r[0] !== S.focus && q.w > front.w && Math.hypot(x - front.x, y + 8 - front.y) < front.r + wd / 2) ok = false;
      if (ok) used.forEach(function (u) { if (Math.abs(u[0] - x) < (u[2] + wd) / 2 + 2 && Math.abs(u[1] - y) < 17) ok = false; });
      if (ok) { used.push([x, y, wd]); t.style.transform = "translate(" + (x - wd / 2).toFixed(1) + "px," + y.toFixed(1) + "px)"; }
      t.style.opacity = ok ? 1 : 0;
    });
    var d = new Date((S.t * 365.25 + 2451545 - 2440587.5) * 86400000);
    var txt = isNaN(d) ? "" : ("0" + (d.getUTCMonth() + 1)).slice(-2) + "." + d.getUTCFullYear();
    if (S.speed < 0.05) txt = ("0" + d.getUTCDate()).slice(-2) + "." + txt;
    if ($("sol-date").textContent !== txt) $("sol-date").textContent = txt;
    P.forEach(function (p) {
      var v = (S.t - S.t0) / p.T, s = v < 10 ? num(Math.floor(v * 10) / 10, 1) : num(Math.floor(v));
      if (laps[p.id].textContent !== s) laps[p.id].textContent = s;
    });
  }

  function card() {
    var el = $("sol-card"), id = S.focus, p = P.filter(function (x) { return x.id === id; })[0];
    el.hidden = !id;
    if (!id) return;
    $("sol-name").textContent = tr("sol.n." + id);
    var de = UI.de["sol.n." + id], dn = $("sol-de");
    dn.hidden = lang === "de";
    dn.textContent = "";
    var w = document.createElement("span"); w.lang = "de"; w.textContent = de; dn.appendChild(w);
    var b = $("sol-say"); b.setAttribute("data-say", de); b.setAttribute("aria-label", tr("sol.say") + ": " + de);
    $("sol-fact").textContent = tr("sol.f." + id);
    var rows = p ? [
      ["sol.dist", tr("sol.mln", { n: num(p.mln) })],
      ["sol.year", p.T < 2 ? tr("sol.days", { n: num(p.T * 365.25) }) : trn("sol.years", Math.round(p.T)).replace("{n}", num(Math.round(p.T)))],
      ["sol.wide", tr("sol.km", { n: num(p.d * 12756) })],
      ["sol.cmp", id === "earth" ? "1" : num(p.d, p.d < 2 ? 2 : 1)]
    ] : [["sol.wide", tr("sol.km", { n: num(1392700) })], ["sol.cmp", num(SUN_D)]];
    var dl = $("sol-rows"); dl.textContent = "";
    rows.forEach(function (r) {
      var x = document.createElement("div"), a = document.createElement("dt"), c = document.createElement("dd");
      a.textContent = tr(r[0]); c.textContent = r[1]; x.appendChild(a); x.appendChild(c); dl.appendChild(x);
    });
  }

  function focus(id) {
    S.focus = id; S.lock = false;
    if (id && (S.view === "dance" || S.view === "fly")) setView("orbit", true);
    bodies.forEach(function (b) { chips[b.id].setAttribute("aria-pressed", String(b.id === id)); });
    var slow = 7 / 365.25;
    if (id && S.speed > slow) setSpeed(slow);
    if (!id) setSpeed(SPEED[S.view] || S.speed);
    if (id) {
      var p = P.filter(function (x) { return x.id === id; })[0], big = S.view === "size", re = S.view === "real";
      var r = p ? (big ? p.d / 2 : re ? 0.03 * Math.sqrt(p.d) : p.s) : big ? SUN_D / 2 : re ? 0.09 : 4;
      S.wdist = fit(r * (id === "saturn" ? 3.6 : id === "earth" && !big ? 4 : id === "sun" ? 2.4 : 2.7));
      if (!big) { S.wpitch = 0.24; if (p) sunny(p); }
    } else home();
    card();
  }
  // Подлетаем с освещённой стороны, чуть сбоку: видны и день, и ночь.
  function sunny(p) {
    var a = Math.atan2(-p.pos[1], -p.pos[0]) + 0.85;
    S.wyaw = a + Math.round((S.yaw - a) / TAU) * TAU;
  }

  var SPEED = { orbit: 1 / 12, real: 0.5, dance: 0.5, fly: 0.5 };
  function setSpeed(v) {
    S.speed = v;
    document.querySelectorAll("#sol-speed button").forEach(function (b) { b.setAttribute("aria-pressed", String(Math.abs(+b.dataset.v - v) < 1e-6)); });
  }
  function setPlay(on) {
    S.play = on;
    $("sol-play").textContent = tr(on ? "sol.pause" : "sol.play");
  }
  function setView(v, keep) {
    S.view = v; S.lock = false;
    if (!keep) { S.focus = ""; bodies.forEach(function (b) { chips[b.id].setAttribute("aria-pressed", "false"); }); card(); }
    if (v === "dance") S.danceFrom = S.t;
    document.querySelectorAll("#sol-views button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === v)); });
    $("sol-text").textContent = tr("sol.t." + v);
    $("sol-time").hidden = v === "size";
    $("sol-date").hidden = v === "size";
    list.classList.toggle("nolaps", v === "size");
    setSpeed(SPEED[v] || S.speed);
    if (!keep) home();
  }
  document.querySelectorAll("#sol-views button").forEach(function (b) { b.addEventListener("click", function () { setView(b.dataset.v); }); });
  document.querySelectorAll("#sol-speed button").forEach(function (b) { b.dataset.v = eval6(b.dataset.v); b.addEventListener("click", function () { setSpeed(+b.dataset.v); if (!S.play) setPlay(true); }); });
  function eval6(s) { var x = s.split("/"); return x[1] ? x[0] / x[1] : +s; }
  $("sol-play").addEventListener("click", function () { setPlay(!S.play); });
  $("sol-zero").addEventListener("click", function () {
    S.t = S.t0 = (Date.now() / 86400000 + 2440587.5 - 2451545) / 365.25; S.danceFrom = S.t;
  });
  function zoom(k) { S.wdist = Math.max(minDist(), Math.min(S.view === "size" ? 900 : 420, S.wdist * k)); }
  function minDist() {
    var p = P.filter(function (x) { return x.id === S.focus; })[0];
    return p ? p.r * 3.2 : S.focus === "sun" ? sunR * 3 : S.view === "real" ? 0.6 : 14;
  }
  $("sol-in").addEventListener("click", function () { zoom(0.7); });
  $("sol-out").addEventListener("click", function () { zoom(1.43); });
  $("sol-home").addEventListener("click", function () { focus(""); });

  // Во весь экран: на iPhone отдельного режима нет, там страница просто растягивается.
  function big(on) {
    box.classList.toggle("big", on);
    document.documentElement.classList.toggle("sol-lock", on);
    $("sol-full").setAttribute("aria-pressed", String(on));
    $("sol-full").setAttribute("aria-label", tr(on ? "sol.small" : "sol.big"));
    if (on && box.requestFullscreen) box.requestFullscreen().catch(function () {});
    if (!on && document.fullscreenElement) document.exitFullscreen();
    resize();
  }
  $("sol-full").addEventListener("click", function () { big(!box.classList.contains("big")); });
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && box.classList.contains("big")) big(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && box.classList.contains("big")) big(false); });

  /* ---------- пальцы и мышь ---------- */
  var drag = null, pts = {}, pinch = 0;
  canvas.addEventListener("pointerdown", function (e) {
    pts[e.pointerId] = [e.clientX, e.clientY];
    canvas.setPointerCapture(e.pointerId);
    if (Object.keys(pts).length === 1) drag = { x: e.clientX, y: e.clientY, far: 0 };
    else { pinch = gap(); if (drag) drag.far = 99; }
  });
  function gap() { var k = Object.keys(pts); return Math.hypot(pts[k[0]][0] - pts[k[1]][0], pts[k[0]][1] - pts[k[1]][1]); }
  canvas.addEventListener("pointermove", function (e) {
    if (!pts[e.pointerId]) return;
    pts[e.pointerId] = [e.clientX, e.clientY];
    if (Object.keys(pts).length > 1) { var g = gap(); if (pinch > 0 && g > 0) zoom(pinch / g); pinch = g; return; }
    if (!drag) return;
    var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.x = e.clientX; drag.y = e.clientY; drag.far += Math.abs(dx) + Math.abs(dy);
    if (drag.far < 5) return;
    S.wyaw -= dx * 0.0065;
    S.wpitch = Math.max(-1.45, Math.min(1.5, S.wpitch + dy * 0.0065));
  });
  function up(e) {
    var tap = e.type === "pointerup" && drag && drag.far < 6 && Object.keys(pts).length === 1;
    delete pts[e.pointerId];
    if (!Object.keys(pts).length) drag = null;
    if (!tap) return;
    var b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, best = null, m = 1;
    [["sun", S.sun, S.sunPx]].concat(P.map(function (p) { return [p.id, p.pos, p.scr || 0]; })).forEach(function (r) {
      var q = screen(r[1]), d = Math.hypot(q.x - x, q.y - y) / Math.max(24, r[2] + 6);
      if (q.w > 0 && d < m) { m = d; best = r[0]; }
    });
    if (best) focus(best);
  }
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  // Колесо крутит страницу, пока сцену не тронули или не раскрыли.
  canvas.addEventListener("wheel", function (e) {
    if (!(box.classList.contains("big") || e.ctrlKey || document.activeElement === canvas)) return;
    e.preventDefault(); zoom(Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * 0.004));
  }, { passive: false });
  canvas.addEventListener("keydown", function (e) {
    var k = { ArrowLeft: [-0.12, 0], ArrowRight: [0.12, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.key];
    if (k) { S.wyaw += k[0]; S.wpitch = Math.max(-1.45, Math.min(1.5, S.wpitch + k[1])); e.preventDefault(); }
    else if (e.key === "+" || e.key === "=") zoom(0.8); else if (e.key === "-") zoom(1.25);
  });

  /* ---------- запуск ---------- */
  [["sol-cv", "sol.alt"], ["sol-chips", "sol.pick"], ["sol-full", "sol.big"], ["sol-in", "sol.in"], ["sol-out", "sol.out"], ["sol-home", "sol.home"]].forEach(function (r) {
    $(r[0]).setAttribute("aria-label", tr(r[1]));
    if ($(r[0]).tagName === "BUTTON") $(r[0]).title = tr(r[1]);
  });
  function resize() {
    var b = stage.getBoundingClientRect(), was = tall;
    if (!b.width) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.width = Math.round(b.width * dpr); H = canvas.height = Math.round(b.height * dpr);
    tall = H > W * 1.05;
    layout();
    if (!S.focus) home(); else if (was !== tall) focus(S.focus);
  }
  var last = 0, run = 0;
  function tick(now) {
    run = requestAnimationFrame(tick);
    if (!S.seen || document.hidden || gl.isContextLost()) { last = now; return; }
    var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
    step(dt); draw(); overlay();
  }
  try { gl = canvas.getContext("webgl", { alpha: false, antialias: true, powerPreference: "high-performance" }); } catch (e) {}
  if (!gl) { $("sol-no").hidden = false; stage.classList.add("off"); return; }
  resize();
  setView("orbit");
  setPlay(!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches));
  function start() { cancelAnimationFrame(run); run = requestAnimationFrame(tick); }
  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); cancelAnimationFrame(run); });
  canvas.addEventListener("webglcontextrestored", function () { init(start); });
  if (window.ResizeObserver) new ResizeObserver(resize).observe(stage); else window.addEventListener("resize", resize);
  if (window.IntersectionObserver) new IntersectionObserver(function (r) { S.seen = r[r.length - 1].isIntersecting; }).observe(stage);
  if (window.STIMME) STIMME.ready(function () { $("sol-say").hidden = false; });
  init(function () { start(); window.SONNE = api; });
  // Для проверки: положение, вид, промотка времени.
  var api = { S: S, P: P, view: setView, focus: focus, skip: function (sec) { for (var i = 0; i < sec * 20; i++) step(0.05); draw(); overlay(); } };
})();
