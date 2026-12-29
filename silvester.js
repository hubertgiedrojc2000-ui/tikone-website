// Das Feuerwerk der Startseite und die spielbare Runde teilen sich die gleichen Flugbahnen.
// Alle Orte sind Anteile der Fläche, die Radien beziehen sich auf die kürzere Seite.
const kreis = Math.PI * 2;
const zufall = Math.random;
const farben = ['#ffb34e', '#ff427b', '#44dbfc', '#a881ff', '#ffd899', '#ff7349'];
const lichter = new Map();
function licht(farbe) {
  if (!lichter.has(farbe)) {
    const bild = document.createElement('canvas');
    bild.width = bild.height = 96;
    const c = bild.getContext('2d');
    const g = c.createRadialGradient(48,48,0,48,48,48);
    for (const [r,a] of [[0,'ff'],[.065,'de'],[.22,'61'],[.56,'21'],[1,'00']]) g.addColorStop(r, farbe+a);
    c.fillStyle = g;
    c.fillRect(0,0,96,96);
    lichter.set(farbe,bild);
  }
  return lichter.get(farbe);
}

export class Himmel {
  constructor(klein = false) {
    this.klein = klein;
    this.raketen = [];
    this.blumen = [];
  }

  starten(vonX, vonY, x, y, radius, farbe, form, dauer, name = '') {
    if (this.raketen.length >= 16) return;
    this.raketen.push({vonX, vonY, x, y, radius, farbe, form, dauer, name, t: 0, bogen: (zufall()-.5)*.11});
  }

  knall(x, y, radius, farbe, form = 'stern', t = 0, name = '') {
    const punkte = [], anzahl = this.klein ? 76 : 124;
    for (let i=0; i<anzahl; i++) {
      const a = kreis*(i+zufall()*.78)/anzahl;
      // Eine Kugel erscheint zur äußeren Schale hin dichter.
      const innen = i%5 === 1;
      const schale = form === 'ring' || form === 'herz' ? 1 : Math.sqrt(1-zufall()**2*.88);
      const r = (innen ? .47 : 1) * schale * (.94+zufall()*.11);
      let dx = Math.cos(a)*r, dy = Math.sin(a)*r;
      if (form === 'herz') {
        dx = Math.sin(a)**3*r;
        dy = (-13*Math.cos(a)+5*Math.cos(a*2)+2*Math.cos(a*3)+Math.cos(a*4))*r/16;
      }
      punkte.push({dx, dy, dauer: (1.25+zufall()*.95)*(form==='weide'?1.36:1),
        hell: .65+zufall()*.35, phase: zufall()*kreis, dicke: .8+zufall()*1.5, innen});
    }
    const blume = {x, y, radius, farbe, form, name, punkte, t};
    this.blumen.push(blume);
    if (this.blumen.length > 10) this.blumen.shift();
    return blume;
  }

  schritt(dt, knall) {
    this.blumen = this.blumen.filter(b => (b.t += dt) < 3);
    for (let i=this.raketen.length-1;i>=0;i--) {
      const r = this.raketen[i];
      if ((r.t += dt) < r.dauer) continue;
      this.raketen.splice(i,1);
      const blume = this.knall(r.x, r.y, r.radius, r.farbe, r.form, r.t-r.dauer, r.name);
      knall?.(blume);
    }
  }

  zeichnen(c,w,h,wasser = 0) {
    const mass = Math.min(w,h), skala = Math.min(1.45,Math.max(.78,mass/610));
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (const b of this.blumen) {
      const x = w*b.x, y = h*b.y, r = mass*b.radius, t = b.t;
      const farbe = farben[b.farbe], schein = licht(farbe), weide = b.form === 'weide';
      const schwerkraft = weide ? .21 : .088;
      const luft = weide ? 1.65 : 2.45;
      const weg = alter => r*(1-Math.exp(-luft*alter));
      const fall = alter => r*schwerkraft*alter*alter;
      const radius = weg(t), tiefe = fall(t);
      const strahl = Math.min(1, t*9);
      const flaeche = (radius + r*.43)*1.6;
      c.globalAlpha = .68*Math.max(0,1-t*.58);
      c.drawImage(schein,x-flaeche,y-flaeche,2*flaeche,2*flaeche);
      if (t<.26) {
        const d = r*(.24+t*.8);
        c.globalAlpha = (1-t/.26)**2;
        c.drawImage(licht('#fff0cb'), x-d,y-d,2*d,2*d);
      }
      if (wasser && t < 1.8) {
        const ufer = wasser*h;
        c.fillStyle = farbe;
        for (let i=0; i<74; i++) {
          const f = i/74, m = f*(h-ufer);
          c.globalAlpha = (.2+.14*Math.sin(i*17+t*11))*(1-f)*(1-t/1.8);
          c.fillRect(x+Math.sin(i*211+t*2)*r*(.09+f*.42),ufer+m,1+r*(.03+.16*f),1.6);
        }
      }
      const stufen = this.klein || this.blumen.length > 5 ? 5 : 9;
      const spur = [];
      for(let j=1; j<=stufen; j++) {
        const alter = Math.max(0,t-(weide ? .72 : .43)*j/stufen);
        spur.push([weg(alter),fall(alter)]);
      }
      for (const p of b.punkte) {
        if (p.dauer<t) continue;
        const f = p.innen ? '#ffe8b3' : farbe;
        const a = Math.min(1,(p.dauer-t)*1.5)*p.hell;
        const px = x+p.dx*radius, py = y+p.dy*radius+tiefe;
        const d = p.dicke*skala;
        const funkeln = .71+.29*Math.sin(t*22+p.phase);
        if (t < 1.7 && b.form !== 'ring' && b.form !== 'herz') {
          c.strokeStyle = f;
          c.globalAlpha = a*.56*strahl;
          c.lineWidth = d*.55;
          const [k,v] = spur[1];
          c.beginPath(); c.moveTo(px,py); c.lineTo(x+p.dx*k,y+p.dy*k+v); c.stroke();
          c.fillStyle = f;
          for(let j=1; j<stufen; j++) {
            const [k,v] = spur[j];
            if (k===0) break;
            c.globalAlpha = a*(1-j/stufen)*(.55+.35*Math.sin(j*19+p.phase));
            c.fillRect(x+p.dx*k, y+p.dy*k+v, d*.72, d*.82);
          }
        }
        c.globalAlpha = a*funkeln;
        c.drawImage(schein,px-4*d,py-4*d,8*d,8*d);
        c.fillStyle = '#fff4d5';
        c.fillRect(px-d*.42,py-d*.42,d*.84,d*.84);
      }
    }
    for (const r of this.raketen) {
      const f = r.t/r.dauer;
      for(let i=32;i>=0;i--) {
        const t = f-i*.012;
        if(t<0) continue;
        const dx = i ? Math.sin(i*17+f*10)*i*.062 : 0;
        const x = w*(r.vonX+(r.x-r.vonX)*t+r.bogen*Math.sin(t*Math.PI))+dx;
        const y = h*(r.vonY+(r.y-r.vonY)*(1.7*t-.7*t*t));
        c.globalAlpha = (1-i/33)**1.5;
        c.fillStyle = i<6 ? '#fff7da' : '#ffc45f';
        c.fillRect(x-skala,y,skala*1.6,skala*(i<9?4:1.75));
        if (i===0) c.drawImage(licht('#ffbc4c'),x-14,y-14,28,28);
      }
    }
    c.restore();
  }
}

function hintergrund(feld) {
  const c = feld.getContext('2d');
  if (!c) { feld.parentElement.classList.add('standbild'); return; }
  const himmel = new Himmel(true);
  const eltern = feld.parentElement;
  let breit, hoch, imBild = false, bild = 0, vorher = 0, naechste = .05, nr = 0;
  // Die Ruhefunktion der Galerie schaltet auch das Panorama um.
  const pause = document.querySelector('.pause');
  const klein = () => breit <= 860;
  function malen() {
    c.clearRect(0,0,breit,hoch);
    himmel.zeichnen(c,breit,hoch,.8);
  }
  function groesse() {
    breit = eltern.clientWidth;
    hoch = eltern.clientHeight;
    const d = Math.min(devicePixelRatio,1.4,2048/breit,1440/hoch);
    feld.width = Math.round(d*breit);
    feld.height = Math.round(d*hoch);
    c.setTransform(d,0,0,d,0,0);
    malen();
  }
  groesse();
  for (const a of (klein() ? [
    [.074,.17,.26,0,'weide',.85], [.91,.19,.24,1,'stern',.58],
    [.79,.083,.15,4,'ring',.65], [.12,.66,.29,2,'stern',.75], [.84,.73,.32,0,'weide',.74]
  ] : [
    [.52,.24,.207,0,'weide',.56], [.916,.28,.234,1,'stern',.39],
    [.815,.107,.116,0,'ring',.59], [.05,.4,.258,3,'stern',.83],
    [.982,.56,.136,4,'weide',.94], [.453,.445,.14,2,'stern',.57]
  ])) himmel.knall(...a);
  malen();
  eltern.classList.add('aktiv');
  new ResizeObserver(groesse).observe(eltern);
  function schleife(zeit) {
    bild = requestAnimationFrame(schleife);
    if (!vorher) vorher = zeit;
    if (zeit-vorher<32) return;
    const dt = Math.min(.07,(zeit-vorher)/1250);
    vorher = zeit;
    if ((naechste-=dt) <= 0) {
      const x = (klein() ? [.92,.08,.8,.18,.06,.91] : [.51,.91,.08,.82,.465,.96])[nr%6];
      const y = klein() ? (nr%3===2 ? .64 : .1)+zufall()*.12 : .16+zufall()*.24;
      const farbe = [4,1,0,3,2,0,1,4,0,2][nr%10], form = ['weide','stern','ring','stern','weide'][nr%5];
      himmel.starten(x+(zufall()-.5)*.18,.8,x,y,(klein() ? .2 : .135)+zufall()*.132,farbe,form,.83+zufall()*.33);
      naechste = .34+zufall()*.23;
      nr++;
    }
    himmel.schritt(dt);
    malen();
  }
  function abgleich() {
    cancelAnimationFrame(bild);
    vorher = 0;
    if (imBild && !document.hidden && pause.getAttribute('aria-pressed') !== 'true' && !document.querySelector('dialog[open],.arena.laeuft.im-bild')) {
      bild = requestAnimationFrame(schleife);
    }
  }
  new IntersectionObserver(([eintrag]) => { imBild = eintrag.isIntersecting; abgleich(); }).observe(feld);
  document.addEventListener('visibilitychange',abgleich);
  const beobachter = new MutationObserver(abgleich);
  for (const el of [pause,document.querySelector('dialog'),document.querySelector('.arena')]) {
    beobachter.observe(el,{attributes:true,attributeFilter:['aria-pressed','open','class']});
  }
}

const feld = document.querySelector('.landscape canvas');
if (feld) hintergrund(feld);
