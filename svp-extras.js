/* SV PRIME REALTY - small add-on features loaded after the main app. Add only; never replace app features. */
(function(){
  try{
    if(!document.getElementById('svp-aduri-link')){
      var a=document.createElement('a');
      a.id='svp-aduri-link';
      a.href='./aduri-dream-valley.html';
      a.textContent='Aduri Dream Valley \u00B7 Shadnagar \u2197';
      a.setAttribute('style','display:block;width:max-content;max-width:92vw;margin:10px auto;background:#092744;color:#f2c75c;border:1px solid #dfad39;border-radius:999px;padding:8px 14px;font:600 13px system-ui,sans-serif;text-decoration:none;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.25)');
      document.body.appendChild(a);
    }
    /* Enquiry upgrade: adds a "Send on WhatsApp" button + thank-you screen to the existing Contact form. Adds only; the original form and Copy/Open buttons stay. */
    (function(){
      var NUM='919177226638',busy=false;
      function field(form,start){
        var ls=form.querySelectorAll('label');
        for(var i=0;i<ls.length;i++){
          var t=(ls[i].firstChild&&ls[i].firstChild.nodeValue||ls[i].textContent||'').trim();
          if(t.toLowerCase().indexOf(start.toLowerCase())===0){var el=ls[i].querySelector('input,select,textarea');return el?(el.value||'').replace(/\s+/g,' ').trim():''}
        }
        return '';
      }
      function thanks(url){
        var o=document.getElementById('svp-ty');if(o)o.remove();
        o=document.createElement('div');o.id='svp-ty';
        o.setAttribute('style','position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(3,10,20,.82);backdrop-filter:blur(6px)');
        o.innerHTML='<div role="dialog" aria-modal="true" style="max-width:400px;width:100%;text-align:center;color:#e8f1fb;font:16px system-ui,sans-serif;background:linear-gradient(160deg,rgba(18,50,79,.95),rgba(5,11,20,.97));border:1px solid #35d4ff;border-radius:16px;padding:22px;box-shadow:0 0 28px rgba(53,212,255,.25)"><div style="font-size:46px">&#9989;</div><h2 style="margin:6px 0;color:#f2c75c;font-size:22px">\u0C27\u0C28\u0C4D\u0C2F\u0C35\u0C3E\u0C26\u0C3E\u0C32\u0C41! Thank you!</h2><p style="margin:8px 0">\u0C2E\u0C47\u0C2E\u0C41 \u0C24\u0C4D\u0C35\u0C30\u0C32\u0C4B call \u0C1A\u0C47\u0C38\u0C4D\u0C24\u0C3E\u0C02.<br>We will call you soon.</p><p style="margin:8px 0;font-size:13px;color:#b9cbe0">WhatsApp \u0C32\u0C4B Send \u0C28\u0C4A\u0C15\u0C4D\u0C15\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C47 \u0C2E\u0C3E \u0C26\u0C17\u0C4D\u0C17\u0C30\u0C15\u0C41 \u0C1A\u0C47\u0C30\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F. Your details reach us once you tap Send in WhatsApp.</p><a id="svp-ty-wa" target="_blank" rel="noopener noreferrer" style="display:block;margin-top:12px;padding:13px;border-radius:12px;background:#1b7a46;color:#fff;font-weight:700;text-decoration:none">WhatsApp open \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F \u00B7 Open WhatsApp</a><button id="svp-ty-x" type="button" style="margin-top:10px;background:none;border:1px solid #3b5a7a;color:#7fe3ff;border-radius:10px;padding:10px 16px;font-size:14px">Close \u00B7 \u0C2E\u0C42\u0C38\u0C3F\u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F</button></div>';
        document.body.appendChild(o);
        o.querySelector('#svp-ty-wa').href=url;
        o.querySelector('#svp-ty-x').onclick=function(){o.remove()};
      }
      function send(form,msgEl){
        var n=field(form,'Name'),m=field(form,'Mobile'),d=m.replace(/\D/g,'');
        if(d.length===12&&d.indexOf('91')===0)d=d.slice(2);
        if(!n||d.length<10){msgEl.textContent='\u0C2A\u0C47\u0C30\u0C41, 10 \u0C05\u0C02\u0C15\u0C46\u0C32 mobile number \u0C30\u0C3E\u0C2F\u0C02\u0C21\u0C3F / Please enter name and a 10-digit mobile number.';msgEl.style.color='#b42318';return}
        if(busy)return;busy=true;setTimeout(function(){busy=false},4000);msgEl.textContent='';
        var rows=[['Name / \u0C2A\u0C47\u0C30\u0C41',n],['Mobile',d.length===10?'+91 '+d:m],['WhatsApp',field(form,'WhatsApp number')],['Looking to',field(form,'Buy / Sell')],['Property type',field(form,'Property type')],['Area / Location',field(form,'Location')],['Budget',field(form,'Budget')],['Size',field(form,'Size')],['Preferred date',field(form,'Preferred date')],['Requirement',field(form,'Requirement')]];
        var t='Hello SV PRIME REALTY, new plot/property enquiry:';
        rows.forEach(function(r){if(r[1])t+='\n'+r[0]+': '+r[1]});
        var u='https://wa.me/'+NUM+'?text='+encodeURIComponent(t);
        thanks(u);
        var w=null;try{w=window.open(u,'_blank','noopener,noreferrer')}catch(e){}
        if(!w){setTimeout(function(){location.href=u},900)}
      }
      function enhance(){
        var form=document.querySelector('form.lead-form');
        if(!form||!form.querySelector('.lead-handoff')||document.getElementById('svp-wa-send'))return;
        var box=document.createElement('div');box.id='svp-wa-box';box.setAttribute('style','margin:14px 0');
        var b=document.createElement('button');b.type='button';b.id='svp-wa-send';
        b.textContent='WhatsApp \u0C32\u0C4B \u0C2A\u0C02\u0C2A\u0C02\u0C21\u0C3F \u00B7 Send on WhatsApp';
        b.setAttribute('style','width:100%;min-height:48px;border:0;border-radius:10px;background:#0b5c3b;color:#fff;font:700 16px system-ui,sans-serif;cursor:pointer');
        var m=document.createElement('p');m.setAttribute('role','alert');m.setAttribute('style','margin:6px 0 0;font-size:13px');
        var s=document.createElement('p');s.setAttribute('style','margin:6px 0 0;font-size:12px;color:#5d6a75');s.textContent='Opens WhatsApp with these details filled in. Tap Send there. \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C2E\u0C41\u0C02\u0C26\u0C47 \u0C30\u0C3E\u0C38\u0C3F \u0C09\u0C02\u0C1F\u0C3E\u0C2F\u0C3F.';
        b.addEventListener('click',function(){send(form,m)});
        box.appendChild(b);box.appendChild(m);box.appendChild(s);
        var h=form.querySelector('.lead-handoff');h.parentNode.insertBefore(box,h);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{enhance()}catch(e){}},200)}).observe(document.body,{childList:true,subtree:true});
      enhance();
    })();
    /* Official links: adds the TS Registrations dashboard link inside the existing "Registration & Stamps" card. Adds only. */
    (function(){
      var URL_='https://registration.telangana.gov.in/RSDB/docsRegistered.htm';
      function add(){
        var cards=document.querySelectorAll('.svx-gov-card');
        for(var i=0;i<cards.length;i++){
          var c=cards[i],h=c.querySelector('h4');
          if(!h||h.textContent.indexOf('Registration')!==0||c.querySelector('#svp-regdash'))continue;
          var br=document.createElement('br');
          var a=document.createElement('a');a.id='svp-regdash';a.className='svx-open';a.href=URL_;a.target='_blank';a.rel='noopener noreferrer';
          a.textContent='\u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23 \u0C30\u0C3F\u0C1C\u0C3F\u0C38\u0C4D\u0C1F\u0C4D\u0C30\u0C47\u0C37\u0C28\u0C4D\u0C32\u0C41 - \u0C05\u0C27\u0C3F\u0C15\u0C3E\u0C30\u0C3F\u0C15 \u0C21\u0C3E\u0C37\u0C4D\u200C\u0C2C\u0C4B\u0C30\u0C4D\u0C21\u0C4D / TS Registrations Dashboard \u2197';
          c.appendChild(br);c.appendChild(a);
        }
      }
      var p=false;
      new MutationObserver(function(){if(p)return;p=true;setTimeout(function(){p=false;try{add()}catch(e){}},300)}).observe(document.body,{childList:true,subtree:true});
      add();
    })();
    /* Compass: small pill opens a live compass (phone sensor) with N/E/S/W and a "plot faces" helper. Adds only. */
    (function(){
      if(document.getElementById('svp-compass-link'))return;
      var pill=document.createElement('button');pill.id='svp-compass-link';pill.type='button';
      pill.textContent='\uD83E\uDDED Compass \u00B7 \u0C26\u0C3F\u0C36\u0C32\u0C41';
      pill.setAttribute('style','display:block;width:max-content;max-width:92vw;background:#092744;color:#9df0c0;border:1px solid #35d49a;border-radius:999px;padding:8px 14px;font:600 13px system-ui,sans-serif;white-space:nowrap;line-height:1.3;margin:10px auto;box-sizing:border-box;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer');
      document.body.appendChild(pill);
      var DIRS=[['N','\u0C09\u0C24\u0C4D\u0C24\u0C30\u0C02',0],['NE','\u0C08\u0C36\u0C3E\u0C28\u0C4D\u0C2F\u0C02',45],['E','\u0C24\u0C42\u0C30\u0C4D\u0C2A\u0C41',90],['SE','\u0C06\u0C17\u0C4D\u0C28\u0C47\u0C2F\u0C02',135],['S','\u0C26\u0C15\u0C4D\u0C37\u0C3F\u0C23\u0C02',180],['SW','\u0C28\u0C48\u0C30\u0C43\u0C24\u0C3F',225],['W','\u0C2A\u0C21\u0C2E\u0C30',270],['NW','\u0C35\u0C3E\u0C2F\u0C35\u0C4D\u0C2F\u0C02',315]];
      var ov=null,heading=null,listening=false,timer=null,target=null;
      function card(h){var i=Math.round(h/45)%8;return DIRS[i]}
      function norm(a){return ((a%360)+360)%360}
      function render(){
        if(!ov)return;
        var d=ov.querySelector('#svp-c-dial'),t=ov.querySelector('#svp-c-txt'),g=ov.querySelector('#svp-c-guide');
        if(heading===null)return;
        d.style.transform='rotate('+(-heading)+'deg)';
        var c=card(heading);t.textContent=Math.round(heading)+'\u00B0 \u00B7 '+c[0]+' ('+c[1]+')';
        if(target!==null){var diff=norm(target-heading);if(diff>180)diff-=360;var ad=Math.abs(diff);
          g.textContent=ad<=10?'\u2705 \u0C2E\u0C40\u0C30\u0C41 \u0C06 \u0C26\u0C3F\u0C36\u0C32\u0C4B \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C30\u0C41 / You are facing it':(diff>0?'\u21BB Turn right ':'\u21BA Turn left ')+Math.round(ad)+'\u00B0'}
        else g.textContent='';
      }
      function onOri(e){
        var h=null;
        if(typeof e.webkitCompassHeading==='number'&&!isNaN(e.webkitCompassHeading))h=e.webkitCompassHeading;
        else if(e.alpha!==null&&e.alpha!==undefined&&(e.absolute||e.type==='deviceorientationabsolute'))h=norm(360-e.alpha);
        if(h===null)return;
        heading=h;clearTimeout(timer);var m=ov&&ov.querySelector('#svp-c-msg');if(m)m.textContent='';render();
      }
      function start(){
        var m=ov.querySelector('#svp-c-msg');
        function go(){
          if(!listening){listening=true;window.addEventListener('deviceorientationabsolute',onOri,true);window.addEventListener('deviceorientation',onOri,true)}
          m.textContent='\u0C38\u0C46\u0C28\u0C4D\u0C38\u0C30\u0C4D \u0C1A\u0C42\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C02... Reading sensor...';
          clearTimeout(timer);timer=setTimeout(function(){if(heading===null)m.textContent='\u0C08 device \u0C32\u0C4B compass sensor \u0C26\u0C4A\u0C30\u0C15\u0C32\u0C47\u0C26\u0C41. \u0C2B\u0C4B\u0C28\u0C4D \u0C32\u0C4B Chrome/Safari \u0C32\u0C4B \u0C24\u0C46\u0C30\u0C35\u0C02\u0C21\u0C3F, location/motion permission \u0C07\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F. Compass sensor not available on this device or permission denied.'},3000);
        }
        try{
          if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
            DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')go();else m.textContent='Permission denied. Settings > Safari > Motion & Orientation Access \u0C06\u0C28\u0C4D \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F.'}).catch(function(){m.textContent='Permission error. Please try again.'});
          }else go();
        }catch(err){m.textContent='Compass not supported here.'}
      }
      function close(){if(ov){ov.remove();ov=null}window.removeEventListener('deviceorientationabsolute',onOri,true);window.removeEventListener('deviceorientation',onOri,true);listening=false;heading=null;target=null;clearTimeout(timer)}
      function open(){
        if(ov)return;
        ov=document.createElement('div');ov.id='svp-compass';
        ov.setAttribute('style','position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(3,10,20,.85);backdrop-filter:blur(6px)');
        var opts='<option value="">\u2014</option>'+DIRS.map(function(d){return '<option value="'+d[2]+'">'+d[0]+' \u00B7 '+d[1]+'</option>'}).join('');
        ov.innerHTML='<div role="dialog" aria-modal="true" aria-label="Compass" style="max-width:380px;width:100%;color:#e8f1fb;font:15px system-ui,sans-serif;text-align:center;background:linear-gradient(160deg,rgba(18,50,79,.97),rgba(5,11,20,.98));border:1px solid #35d49a;border-radius:16px;padding:18px;box-shadow:0 0 28px rgba(53,212,154,.2)">'
        +'<h2 style="margin:0 0 4px;font-size:19px;color:#f2c75c">\uD83E\uDDED Compass \u00B7 \u0C26\u0C3F\u0C36\u0C32\u0C41</h2>'
        +'<p style="margin:0 0 10px;font-size:12px;color:#b9cbe0">\u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D \u0C26\u0C17\u0C4D\u0C17\u0C30 \u0C28\u0C3F\u0C32\u0C2C\u0C21\u0C3F \u0C2B\u0C4B\u0C28\u0C4D \u0C2A\u0C4D\u0C32\u0C47\u0C28\u0C4D\u0C17\u0C3E \u0C2A\u0C1F\u0C4D\u0C1F\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F. Stand at the plot, hold the phone flat.</p>'
        +'<div style="position:relative;width:220px;height:220px;margin:6px auto"><div style="position:absolute;left:50%;top:-6px;transform:translateX(-50%);color:#ff6b6b;font-size:16px">\u25BC</div>'
        +'<div id="svp-c-dial" style="width:220px;height:220px;border-radius:50%;border:2px solid #35d4ff;position:relative;background:radial-gradient(circle,#0b2238,#050b14);transition:transform .15s linear">'
        +'<b style="position:absolute;left:50%;top:6px;transform:translateX(-50%);color:#ff6b6b;font-size:20px">N</b>'
        +'<b style="position:absolute;right:10px;top:50%;transform:translateY(-50%);color:#f2c75c;font-size:18px">E</b>'
        +'<b style="position:absolute;left:50%;bottom:6px;transform:translateX(-50%);color:#f2c75c;font-size:18px">S</b>'
        +'<b style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:#f2c75c;font-size:18px">W</b>'
        +'<div style="position:absolute;left:50%;top:30px;bottom:50%;width:3px;margin-left:-1.5px;background:#ff6b6b;border-radius:2px"></div></div></div>'
        +'<div id="svp-c-txt" style="font-size:22px;font-weight:700;color:#7fe3ff;min-height:30px">\u2014</div>'
        +'<div id="svp-c-msg" style="font-size:12px;color:#ffb3b3;min-height:16px;margin:4px 0"></div>'
        +'<button id="svp-c-start" type="button" style="width:100%;min-height:46px;border:0;border-radius:10px;background:#0b5c3b;color:#fff;font:700 15px system-ui,sans-serif;margin-top:4px">Start compass \u00B7 \u0C2A\u0C4D\u0C30\u0C3E\u0C30\u0C02\u0C2D\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F</button>'
        +'<label style="display:block;margin-top:12px;font-size:13px;text-align:left">\u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D facing (\u0C2E\u0C40\u0C15\u0C41 \u0C24\u0C46\u0C32\u0C3F\u0C38\u0C3F\u0C28\u0C26\u0C3F \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F) / Plot faces (pick if known)<select id="svp-c-sel" style="width:100%;margin-top:4px;padding:10px;border-radius:8px;border:1px solid #3b5a7a;background:#050c16;color:#fff;font-size:15px">'+opts+'</select></label>'
        +'<div id="svp-c-guide" style="margin-top:8px;font-size:14px;color:#9df0c0;min-height:20px"></div>'
        +'<p style="margin:8px 0 0;font-size:11px;color:#8aa3be">Phone compass can be off by some degrees near metal or electronics. Confirm plot facing from documents / Vastu expert. \u0C2B\u0C4B\u0C28\u0C4D compass \u0C32\u0C4B \u0C15\u0C4A\u0C02\u0C1A\u0C46\u0C02 \u0C24\u0C47\u0C21\u0C3E \u0C09\u0C02\u0C21\u0C35\u0C1A\u0C4D\u0C1A\u0C41.</p>'
        +'<button id="svp-c-x" type="button" style="margin-top:10px;background:none;border:1px solid #3b5a7a;color:#7fe3ff;border-radius:10px;padding:10px 16px;font-size:14px">Close \u00B7 \u0C2E\u0C42\u0C38\u0C3F\u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F</button></div>';
        document.body.appendChild(ov);
        ov.querySelector('#svp-c-x').onclick=close;
        ov.addEventListener('click',function(e){if(e.target===ov)close()});
        ov.querySelector('#svp-c-start').onclick=start;
        ov.querySelector('#svp-c-sel').onchange=function(){target=this.value===''?null:Number(this.value);render();if(target===null)ov.querySelector('#svp-c-guide').textContent=''};
      }
      pill.addEventListener('click',open);
    })();
  }catch(e){}
})();
    /* Back to Top: small round button shows after scrolling down; smooth scroll to top. Adds only. */
    (function(){
      if(document.getElementById('svp-totop'))return;
      var b=document.createElement('button');b.id='svp-totop';b.type='button';
      b.textContent='↑';
      b.setAttribute('aria-label','పైకి వెళ్లండి / Back to top');
      b.setAttribute('style','position:fixed;left:12px;bottom:212px;z-index:54;width:40px;height:40px;border-radius:50%;background:rgba(9,39,68,.85);color:#9df0c0;border:1px solid #35d49a;font:700 18px/1 system-ui,sans-serif;padding:0;margin:0;box-sizing:border-box;box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer;display:none;align-items:center;justify-content:center;backdrop-filter:blur(4px)');
      document.body.appendChild(b);
      function sc(){return Math.max(document.body?document.body.scrollTop:0,document.documentElement.scrollTop||0)}
      var idleT=null;
      function onScroll(){
        if(sc()<=600){b.style.display='none';clearTimeout(idleT);return}
        b.style.display='none';
        clearTimeout(idleT);
        idleT=setTimeout(function(){if(sc()>600)b.style.display='flex'},700);
      }
      window.addEventListener('scroll',onScroll,{passive:true});
      if(document.body)document.body.addEventListener('scroll',onScroll,{passive:true});
      b.addEventListener('click',function(){
        try{document.body.scrollTo({top:0,behavior:'smooth'})}catch(e){document.body.scrollTop=0}
        try{window.scrollTo({top:0,behavior:'smooth'})}catch(e){window.scrollTo(0,0)}
      });
      onScroll();
    })();
    /* Prepayment calculator: extra monthly payment -> new tenure, time & interest saved. Injected after the existing EMI card and follows the EMI tab. Adds only. */
    (function(){
      function emiCard(){return document.getElementById('svx-emi')}
      function fmt(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')}
      function ym(m){var y=Math.floor(m/12),r=m%12;return y>0?(r>0?y+' yrs '+r+' mos':y+' yrs'):r+' mos'}
      function sim(p,r,pay){
        var i=r/1200,bal=p,m=0,g=0;
        while(bal>0.5&&m<1200){
          var it=bal*i;g+=it;
          var pr=pay-it;if(pr<=0)return null;
          if(pr>bal)pr=bal;
          bal-=pr;m++;
        }
        return bal>0.5?null:{m:m,interest:g};
      }
      function calc(){
        var err=document.getElementById('svp-pp-err'),out=document.getElementById('svp-pp-out');
        var p=parseFloat(document.getElementById('svp-pp-p').value),
            r=parseFloat(document.getElementById('svp-pp-r').value),
            y=parseFloat(document.getElementById('svp-pp-n').value),
            x=parseFloat(document.getElementById('svp-pp-x').value)||0;
        err.hidden=true;out.hidden=true;
        if(!(p>0)||!(r>=0)||!(y>=1)||y>40||x<0){
          err.textContent='\u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Please check the values.';err.hidden=false;return;
        }
        var n=Math.round(y*12),i=r/1200;
        var E=r>0?p*i/(1-Math.pow(1+i,-n)):p/n;
        var base=sim(p,r,E),withX=sim(p,r,E+x);
        if(!base||!withX){
          err.textContent='\u0C08 \u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C24\u0C4B \u0C32\u0C46\u0C15\u0C4D\u0C15 \u0C15\u0C3E\u0C26\u0C41. Cannot compute with these values.';err.hidden=false;return;
        }
        var sm=base.m-withX.m,si=base.interest-withX.interest;
        document.getElementById('svp-pp-new').textContent=ym(withX.m)+' ('+withX.m+' months)';
        document.getElementById('svp-pp-time').textContent=sm>0?ym(sm):'0';
        document.getElementById('svp-pp-save').textContent=fmt(si>0?si:0);
        out.hidden=false;
      }
      function sync(emi){var s=document.getElementById('svp-prepay');if(s&&emi)s.hidden=emi.hidden}
      function ensure(){
        var emi=emiCard();if(!emi||!emi.parentNode)return;
        var s=document.getElementById('svp-prepay');
        if(s){sync(emi);return}
        s=document.createElement('section');s.id='svp-prepay';s.className='svx-card';s.setAttribute('aria-label','Prepayment calculator');
        s.hidden=emi.hidden;
        s.innerHTML='<span class="svx-kicker">Home loan \u00B7 Prepayment</span>'
          +'<h2>Prepayment Calculator \u00B7 \u0C2E\u0C41\u0C02\u0C26\u0C38\u0C4D\u0C24\u0C41 \u0C1A\u0C46\u0C32\u0C4D\u0C32\u0C3F\u0C02\u0C2A\u0C41</h2>'
          +'<p class="svx-muted">\u0C2A\u0C4D\u0C30\u0C24\u0C3F \u0C28\u0C46\u0C32\u0C3E \u0C15\u0C4A\u0C02\u0C24 extra \u0C1A\u0C46\u0C32\u0C4D\u0C32\u0C3F\u0C38\u0C4D\u0C24\u0C47 \u0C0E\u0C02\u0C24 \u0C06\u0C26\u0C3E \u0C05\u0C35\u0C41\u0C24\u0C41\u0C02\u0C26\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. See what a small extra monthly payment saves. Indicative only - final figures depend on your bank.</p>'
          +'<label class="svx-field">Loan amount (\u20B9) \u00B7 \u0C30\u0C41\u0C23 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02<input id="svp-pp-p" type="number" inputmode="numeric" min="0" placeholder="e.g. 5000000" value="5000000"></label>'
          +'<label class="svx-field">Interest rate (% per year) \u00B7 \u0C35\u0C21\u0C4D\u0C21\u0C40 \u0C30\u0C47\u0C1F\u0C41<input id="svp-pp-r" type="number" inputmode="decimal" min="0" step="0.05" placeholder="e.g. 8.5" value="8.5"></label>'
          +'<label class="svx-field">Tenure (years) \u00B7 \u0C15\u0C3E\u0C32\u0C02 (\u0C38\u0C02\u0C35\u0C24\u0C4D\u0C38\u0C30\u0C3E\u0C32\u0C41)<input id="svp-pp-n" type="number" inputmode="numeric" min="1" max="40" placeholder="20" value="20"></label>'
          +'<label class="svx-field">Extra per month (\u20B9) \u00B7 \u0C28\u0C46\u0C32\u0C15\u0C41 \u0C05\u0C26\u0C28\u0C2A\u0C41<input id="svp-pp-x" type="number" inputmode="numeric" min="0" placeholder="e.g. 5000" value="5000"></label>'
          +'<p id="svp-pp-err" class="svx-err" role="alert" hidden></p>'
          +'<button id="svp-pp-go" type="button" class="svx-btn">\u0C32\u0C46\u0C15\u0C4D\u0C15 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F \u00B7 Calculate</button>'
          +'<div class="svx-emi-out" id="svp-pp-out" aria-live="polite" hidden>'
          +'<span>\u0C15\u0C4A\u0C24\u0C4D\u0C24 tenure \u00B7 New tenure</span><span class="svx-big" id="svp-pp-new"></span>'
          +'<span class="svx-row"><span>\u0C38\u0C2E\u0C2F\u0C02 \u0C06\u0C26\u0C3E \u00B7 Time saved</span><b id="svp-pp-time" style="color:#fff"></b></span>'
          +'<span class="svx-row"><span>\u0C35\u0C21\u0C4D\u0C21\u0C40 \u0C06\u0C26\u0C3E \u00B7 Interest saved</span><b id="svp-pp-save" style="color:#fff"></b></span></div>';
        emi.parentNode.insertBefore(s,emi.nextSibling);
        s.querySelector('#svp-pp-go').addEventListener('click',calc);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var e=emiCard();if(e){ensure();sync(e)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();
    /* Rental yield calculator: property value + monthly rent -> annual rent and gross yield %. Injected after the prepayment card and follows the EMI tab. Adds only. */
    (function(){
      function anchor(){return document.getElementById('svp-prepay')||document.getElementById('svx-emi')}
      function fmt(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')}
      function calc(){
        var err=document.getElementById('svp-ry-err'),out=document.getElementById('svp-ry-out');
        var v=parseFloat(document.getElementById('svp-ry-v').value),
            m=parseFloat(document.getElementById('svp-ry-m').value);
        err.hidden=true;out.hidden=true;
        if(!(v>0)||!(m>=0)){
          err.textContent='\u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Please check the values.';err.hidden=false;return;
        }
        var annual=m*12,y=annual/v*100;
        document.getElementById('svp-ry-annual').textContent=fmt(annual);
        document.getElementById('svp-ry-yield').textContent=(Math.round(y*100)/100).toLocaleString('en-IN')+'%';
        out.hidden=false;
      }
      function sync(a){var s=document.getElementById('svp-rentyield');if(s&&a)s.hidden=a.hidden}
      function ensure(){
        var a=anchor();if(!a||!a.parentNode)return;
        var s=document.getElementById('svp-rentyield');
        if(s){sync(a);return}
        s=document.createElement('section');s.id='svp-rentyield';s.className='svx-card';s.setAttribute('aria-label','Rental yield calculator');
        s.hidden=a.hidden;
        s.innerHTML='<span class="svx-kicker">Investment \u00B7 Rent</span>'
          +'<h2>Rental Yield Calculator \u00B7 \u0C05\u0C21\u0C4D\u0C21\u0C46 \u0C32\u0C3E\u0C2D\u0C02</h2>'
          +'<p class="svx-muted">\u0C2E\u0C40 \u0C2A\u0C4D\u0C30\u0C3E\u0C2A\u0C30\u0C4D\u0C1F\u0C40 \u0C05\u0C21\u0C4D\u0C21\u0C46 \u0C0E\u0C02\u0C24 \u0C32\u0C3E\u0C2D\u0C02 \u0C07\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. See what yearly return your rent gives. Indicative only - maintenance, tax and vacancy not included.</p>'
          +'<label class="svx-field">Property value (\u20B9) \u00B7 \u0C2A\u0C4D\u0C30\u0C3E\u0C2A\u0C30\u0C4D\u0C1F\u0C40 \u0C35\u0C3F\u0C32\u0C41\u0C35<input id="svp-ry-v" type="number" inputmode="numeric" min="0" placeholder="e.g. 5000000" value="5000000"></label>'
          +'<label class="svx-field">Monthly rent (\u20B9) \u00B7 \u0C28\u0C46\u0C32\u0C3E \u0C05\u0C21\u0C4D\u0C21\u0C46<input id="svp-ry-m" type="number" inputmode="numeric" min="0" placeholder="e.g. 15000" value="15000"></label>'
          +'<p id="svp-ry-err" class="svx-err" role="alert" hidden></p>'
          +'<button id="svp-ry-go" type="button" class="svx-btn">\u0C32\u0C46\u0C15\u0C4D\u0C15 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F \u00B7 Calculate</button>'
          +'<div class="svx-emi-out" id="svp-ry-out" aria-live="polite" hidden>'
          +'<span>\u0C17\u0C4D\u0C30\u0C3E\u0C38\u0C4D yield \u00B7 Gross yield</span><span class="svx-big" id="svp-ry-yield"></span>'
          +'<span class="svx-row"><span>\u0C38\u0C3E\u0C02\u0C35\u0C24\u0C4D\u0C38\u0C30 \u0C05\u0C21\u0C4D\u0C21\u0C46 \u00B7 Annual rent</span><b id="svp-ry-annual" style="color:#fff"></b></span></div>';
        a.parentNode.insertBefore(s,a.nextSibling);
        s.querySelector('#svp-ry-go').addEventListener('click',calc);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var a=anchor();if(a){ensure();sync(a)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();
    /* Loan eligibility calculator: income + existing EMIs + rate + tenure -> max affordable EMI and indicative eligible loan. Injected after the rental-yield card and follows the EMI tab. Adds only. */
    (function(){
      function anchor(){return document.getElementById('svp-rentyield')||document.getElementById('svp-prepay')||document.getElementById('svx-emi')}
      function fmt(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')}
      function calc(){
        var err=document.getElementById('svp-el-err'),out=document.getElementById('svp-el-out');
        var inc=parseFloat(document.getElementById('svp-el-inc').value),
            ex=parseFloat(document.getElementById('svp-el-ex').value)||0,
            rate=parseFloat(document.getElementById('svp-el-r').value),
            yrs=parseFloat(document.getElementById('svp-el-t').value);
        err.hidden=true;out.hidden=true;
        if(!(inc>0)||!(rate>=0)||!(yrs>0)||ex<0){
          err.textContent='\u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Please check the values.';err.hidden=false;return;
        }
        var maxEmi=inc*0.5-ex;
        if(!(maxEmi>0)){
          err.textContent='\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24 EMI \u0C32\u0C41 \u0C05\u0C27\u0C3F\u0C15\u0C02. Existing EMIs are too high for this income.';err.hidden=false;return;
        }
        var i=rate/1200,n=Math.round(yrs*12);
        var loan=i>0?maxEmi*(1-Math.pow(1+i,-n))/i:maxEmi*n;
        document.getElementById('svp-el-emi').textContent=fmt(maxEmi);
        document.getElementById('svp-el-loan').textContent=fmt(loan);
        out.hidden=false;
      }
      function sync(a){var s=document.getElementById('svp-elig');if(s&&a)s.hidden=a.hidden}
      function ensure(){
        var a=anchor();if(!a||!a.parentNode)return;
        var s=document.getElementById('svp-elig');
        if(s){sync(a);return}
        s=document.createElement('section');s.id='svp-elig';s.className='svx-card';s.setAttribute('aria-label','Loan eligibility calculator');
        s.hidden=a.hidden;
        s.innerHTML='<span class="svx-kicker">Home Loan \u00B7 Eligibility</span>'
          +'<h2>Loan Eligibility \u00B7 \u0C32\u0C4B\u0C28\u0C4D \u0C05\u0C30\u0C4D\u0C39\u0C24</h2>'
          +'<p class="svx-muted">\u0C2E\u0C40 \u0C06\u0C26\u0C3E\u0C2F\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C0E\u0C02\u0C24 \u0C32\u0C4B\u0C28\u0C4D \u0C35\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. See how much loan your income can support. Indicative only - bank approval depends on credit score and other factors.</p>'
          +'<label class="svx-field">Monthly income (\u20B9) \u00B7 \u0C28\u0C46\u0C32 \u0C06\u0C26\u0C3E\u0C2F\u0C02<input id="svp-el-inc" type="number" inputmode="numeric" min="0" placeholder="e.g. 100000" value="100000"></label>'
          +'<label class="svx-field">Existing EMIs (\u20B9) \u00B7 \u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24 EMI \u0C32\u0C41<input id="svp-el-ex" type="number" inputmode="numeric" min="0" placeholder="e.g. 0" value="0"></label>'
          +'<label class="svx-field">Interest rate (% per year) \u00B7 \u0C35\u0C21\u0C4D\u0C21\u0C40 \u0C30\u0C47\u0C1F\u0C41<input id="svp-el-r" type="number" inputmode="decimal" min="0" step="0.05" placeholder="e.g. 8.5" value="8.5"></label>'
          +'<label class="svx-field">Tenure (years) \u00B7 \u0C15\u0C3E\u0C32\u0C02 (\u0C38\u0C02\u0C35\u0C24\u0C4D\u0C38\u0C30\u0C3E\u0C32\u0C41)<input id="svp-el-t" type="number" inputmode="numeric" min="1" max="30" placeholder="e.g. 20" value="20"></label>'
          +'<p id="svp-el-err" class="svx-err" role="alert" hidden></p>'
          +'<button id="svp-el-go" type="button" class="svx-btn">\u0C32\u0C46\u0C15\u0C4D\u0C15 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F \u00B7 Calculate</button>'
          +'<div class="svx-emi-out" id="svp-el-out" aria-live="polite" hidden>'
          +'<span>\u0C05\u0C02\u0C1A\u0C28\u0C3E \u0C32\u0C4B\u0C28\u0C4D \u00B7 Eligible loan</span><span class="svx-big" id="svp-el-loan"></span>'
          +'<span class="svx-row"><span>\u0C2E\u0C40\u0C30\u0C41 \u0C1A\u0C46\u0C32\u0C4D\u0C32\u0C3F\u0C02\u0C1A\u0C17\u0C32 EMI \u00B7 Max EMI you can pay</span><b id="svp-el-emi" style="color:#fff"></b></span></div>';
        a.parentNode.insertBefore(s,a.nextSibling);
        s.querySelector('#svp-el-go').addEventListener('click',calc);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var a=anchor();if(a){ensure();sync(a)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();
    /* Plot price calculator: area (sq yds) x rate per sq yd -> total price, shown in rupees and lakhs/crores. Injected after the loan-eligibility card and follows the EMI tab. Adds only. */
    (function(){
      function anchor(){return document.getElementById('svp-elig')||document.getElementById('svp-rentyield')||document.getElementById('svp-prepay')||document.getElementById('svx-emi')}
      function fmt(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')}
      function calc(){
        var err=document.getElementById('svp-pc-err'),out=document.getElementById('svp-pc-out');
        var a=parseFloat(document.getElementById('svp-pc-a').value),
            r=parseFloat(document.getElementById('svp-pc-r').value);
        err.hidden=true;out.hidden=true;
        if(!(a>0)||!(r>=0)){
          err.textContent='\u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Please check the values.';err.hidden=false;return;
        }
        var total=a*r;
        document.getElementById('svp-pc-total').textContent=fmt(total);
        document.getElementById('svp-pc-lc').textContent=total>=10000000
          ?(Math.round(total/10000000*100)/100).toLocaleString('en-IN')+' \u0C15\u0C4B\u0C1F\u0C4D\u0C32\u0C41 / Cr'
          :(Math.round(total/100000*10)/10).toLocaleString('en-IN')+' \u0C32\u0C15\u0C4D\u0C37\u0C32\u0C41 / lakhs';
        out.hidden=false;
      }
      function sync(a){var s=document.getElementById('svp-plotcalc');if(s&&a)s.hidden=a.hidden}
      function ensure(){
        var a=anchor();if(!a||!a.parentNode)return;
        var s=document.getElementById('svp-plotcalc');
        if(s){sync(a);return}
        s=document.createElement('section');s.id='svp-plotcalc';s.className='svx-card';s.setAttribute('aria-label','Plot price calculator');
        s.hidden=a.hidden;
        s.innerHTML='<span class="svx-kicker">Plots \u00B7 Price</span>'
          +'<h2>Plot Price Calculator \u00B7 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D \u0C27\u0C30 \u0C32\u0C46\u0C15\u0C4D\u0C15</h2>'
          +'<p class="svx-muted">\u0C2E\u0C40 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D \u0C27\u0C30 \u0C0E\u0C02\u0C24 \u0C05\u0C35\u0C41\u0C24\u0C41\u0C02\u0C26\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. See the total price for your plot area and rate. Indicative only - final price as per the developer\u2019s quote.</p>'
          +'<label class="svx-field">Plot area (sq yds) \u00B7 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C40\u0C30\u0C4D\u0C23\u0C02 (\u0C17\u0C1C\u0C3E\u0C32\u0C41)<input id="svp-pc-a" type="number" inputmode="numeric" min="0" placeholder="e.g. 200" value="200"></label>'
          +'<label class="svx-field">Rate per sq yd (\u20B9) \u00B7 \u0C17\u0C1C\u0C3E\u0C28\u0C3F\u0C15\u0C3F \u0C27\u0C30<input id="svp-pc-r" type="number" inputmode="numeric" min="0" placeholder="e.g. 25000" value="25000"></label>'
          +'<p id="svp-pc-err" class="svx-err" role="alert" hidden></p>'
          +'<button id="svp-pc-go" type="button" class="svx-btn">\u0C32\u0C46\u0C15\u0C4D\u0C15 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F \u00B7 Calculate</button>'
          +'<div class="svx-emi-out" id="svp-pc-out" aria-live="polite" hidden>'
          +'<span>\u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C27\u0C30 \u00B7 Total price</span><span class="svx-big" id="svp-pc-total"></span>'
          +'<span class="svx-row"><span>\u0C32\u0C15\u0C4D\u0C37\u0C32\u0C41/\u0C15\u0C4B\u0C1F\u0C4D\u0C32\u0C41 \u00B7 In lakhs/crores</span><b id="svp-pc-lc" style="color:#fff"></b></span></div>';
        a.parentNode.insertBefore(s,a.nextSibling);
        s.querySelector('#svp-pc-go').addEventListener('click',calc);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var a=anchor();if(a){ensure();sync(a)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();
    /* Site visit checklist: bilingual checkbox list of things to verify during a plot visit, with a done counter. Injected after the Book Site Visit card and follows that tab. Adds only; no storage. */
    (function(){
      var ITEMS=[
        ['Ask for the approval copy (DTCP / HMDA / RERA as applicable)','\u0C05\u0C2A\u0C4D\u0C30\u0C42\u0C35\u0C32\u0C4D \u0C15\u0C3E\u0C2A\u0C40 \u0C05\u0C21\u0C17\u0C02\u0C21\u0C3F'],
        ['Check the EC (Encumbrance Certificate)','EC \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F'],
        ['Note the survey number','\u0C38\u0C30\u0C4D\u0C35\u0C47 \u0C28\u0C02\u0C2C\u0C30\u0C4D \u0C28\u0C4B\u0C1F\u0C4D \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C02\u0C21\u0C3F'],
        ['Walk the plot boundaries','\u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D \u0C2C\u0C4C\u0C02\u0C21\u0C30\u0C40\u0C32\u0C41 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F'],
        ['Check road access and width','\u0C30\u0C4B\u0C21\u0C4D\u0C21\u0C41 \u0C2F\u0C3E\u0C15\u0C4D\u0C38\u0C46\u0C38\u0C4D, \u0C35\u0C46\u0C21\u0C32\u0C4D\u0C2A\u0C41 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F'],
        ['Ask about water and electricity','\u0C28\u0C40\u0C30\u0C41, \u0C15\u0C30\u0C46\u0C02\u0C1F\u0C4D \u0C17\u0C41\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C05\u0C21\u0C17\u0C02\u0C21\u0C3F'],
        ['Compare the rate with nearby plots','\u0C2A\u0C15\u0C4D\u0C15 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D\u0C32 \u0C27\u0C30\u0C32\u0C41 \u0C2A\u0C4B\u0C32\u0C4D\u0C1A\u0C02\u0C21\u0C3F'],
        ['Talk to neighbours if you can','\u0C2A\u0C15\u0C4D\u0C15\u0C35\u0C3E\u0C30\u0C3F\u0C28\u0C3F \u0C15\u0C42\u0C21\u0C3E \u0C05\u0C21\u0C17\u0C02\u0C21\u0C3F']
      ];
      function anchor(){return document.getElementById('svx-visit')}
      function count(){
        var s=document.getElementById('svp-visitlist');if(!s)return;
        var n=s.querySelectorAll('.svp-vl-cb:checked').length;
        var c=document.getElementById('svp-vl-count');
        if(c)c.textContent=n+' / '+ITEMS.length+' \u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F \u00B7 done';
      }
      function sync(a){var s=document.getElementById('svp-visitlist');if(s&&a)s.hidden=a.hidden}
      function ensure(){
        var a=anchor();if(!a||!a.parentNode)return;
        var s=document.getElementById('svp-visitlist');
        if(s){sync(a);return}
        s=document.createElement('section');s.id='svp-visitlist';s.className='svx-card';s.setAttribute('aria-label','Site visit checklist');
        s.hidden=a.hidden;
        var h='<span class="svx-kicker">Visit \u00B7 Be ready</span>'
          +'<h2>Site Visit Checklist \u00B7 \u0C38\u0C48\u0C1F\u0C4D \u0C35\u0C3F\u0C1C\u0C3F\u0C1F\u0C4D \u0C1A\u0C46\u0C15\u0C4D \u0C32\u0C3F\u0C38\u0C4D\u0C1F\u0C4D</h2>'
          +'<p class="svx-muted">\u0C35\u0C3F\u0C1C\u0C3F\u0C1F\u0C4D\u0C32\u0C4B \u0C07\u0C35\u0C3F \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Tick these off during your visit - they stay only on this screen, nothing is saved.</p>';
        for(var i=0;i<ITEMS.length;i++){
          h+='<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;color:#dce6f2;margin:7px 0;cursor:pointer">'
            +'<input type="checkbox" class="svp-vl-cb" style="margin-top:2px;accent-color:#f2c75c;width:16px;height:16px;flex:none">'
            +'<span>'+ITEMS[i][0]+' \u00B7 '+ITEMS[i][1]+'</span></label>';
        }
        h+='<p class="svx-muted" id="svp-vl-count" aria-live="polite" style="margin-top:8px">0 / '+ITEMS.length+' \u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F \u00B7 done</p>';
        s.innerHTML=h;
        a.parentNode.insertBefore(s,a.nextSibling);
        s.addEventListener('change',function(e){if(e.target&&e.target.classList.contains('svp-vl-cb'))count()});
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var a=anchor();if(a){ensure();sync(a)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();
    /* Down payment planner: property price + down payment % -> down payment amount and loan needed. Injected after the plot-price card and follows the EMI tab. Adds only. */
    (function(){
      function anchor(){return document.getElementById('svp-plotcalc')||document.getElementById('svp-elig')||document.getElementById('svx-emi')}
      function fmt(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')}
      function calc(){
        var err=document.getElementById('svp-dp-err'),out=document.getElementById('svp-dp-out');
        var p=parseFloat(document.getElementById('svp-dp-p').value),
            pc=parseFloat(document.getElementById('svp-dp-pc').value);
        err.hidden=true;out.hidden=true;
        if(!(p>0)||!(pc>=0)||pc>100){err.textContent='\u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Please check the values.';err.hidden=false;return}
        var d=p*pc/100;
        document.getElementById('svp-dp-amt').textContent=fmt(d);
        document.getElementById('svp-dp-loan').textContent=fmt(p-d);
        out.hidden=false;
      }
      function sync(a){var s=document.getElementById('svp-dpplan');if(s&&a)s.hidden=a.hidden}
      function ensure(){
        var a=anchor();if(!a||!a.parentNode)return;
        var s=document.getElementById('svp-dpplan');
        if(s){sync(a);return}
        s=document.createElement('section');s.id='svp-dpplan';s.className='svx-card';s.setAttribute('aria-label','Down payment planner');
        s.hidden=a.hidden;
        s.innerHTML='<span class="svx-kicker">Home Loan \u00B7 Down payment</span>'
          +'<h2>Down Payment Planner \u00B7 \u0C21\u0C4C\u0C28\u0C4D \u0C2A\u0C47\u0C2E\u0C46\u0C02\u0C1F\u0C4D \u0C32\u0C46\u0C15\u0C4D\u0C15</h2>'
          +'<p class="svx-muted">\u0C21\u0C4C\u0C28\u0C4D \u0C2A\u0C47\u0C2E\u0C46\u0C02\u0C1F\u0C4D \u0C0E\u0C02\u0C24, \u0C32\u0C4B\u0C28\u0C4D \u0C0E\u0C02\u0C24 \u0C15\u0C3E\u0C35\u0C3E\u0C32\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. See your down payment and the loan needed. Indicative only - registration and other charges are extra.</p>'
          +'<label class="svx-field">Property price (\u20B9) \u00B7 \u0C2A\u0C4D\u0C30\u0C3E\u0C2A\u0C30\u0C4D\u0C1F\u0C40 \u0C27\u0C30<input id="svp-dp-p" type="number" inputmode="numeric" min="0" placeholder="e.g. 5000000" value="5000000"></label>'
          +'<label class="svx-field">Down payment (%) \u00B7 \u0C21\u0C4C\u0C28\u0C4D \u0C2A\u0C47\u0C2E\u0C46\u0C02\u0C1F\u0C4D \u0C36\u0C3E\u0C24\u0C02<input id="svp-dp-pc" type="number" inputmode="decimal" min="0" max="100" step="1" placeholder="e.g. 20" value="20"></label>'
          +'<p id="svp-dp-err" class="svx-err" role="alert" hidden></p>'
          +'<button id="svp-dp-go" type="button" class="svx-btn">\u0C32\u0C46\u0C15\u0C4D\u0C15 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F \u00B7 Calculate</button>'
          +'<div class="svx-emi-out" id="svp-dp-out" aria-live="polite" hidden>'
          +'<span>\u0C21\u0C4C\u0C28\u0C4D \u0C2A\u0C47\u0C2E\u0C46\u0C02\u0C1F\u0C4D \u00B7 Down payment</span><span class="svx-big" id="svp-dp-amt"></span>'
          +'<span class="svx-row"><span>\u0C32\u0C4B\u0C28\u0C4D \u0C05\u0C35\u0C38\u0C30\u0C02 \u00B7 Loan needed</span><b id="svp-dp-loan" style="color:#fff"></b></span></div>';
        a.parentNode.insertBefore(s,a.nextSibling);
        s.querySelector('#svp-dp-go').addEventListener('click',calc);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var a=anchor();if(a){ensure();sync(a)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();

    /* Plot comparison: two plot quotes -> total price each, per-sq-ft rate and which one costs less. Injected after the down-payment card and follows the EMI tab. Adds only; no storage. */
    (function(){
      function anchor(){return document.getElementById('svp-dpplan')||document.getElementById('svp-plotcalc')||document.getElementById('svx-emi')}
      function fmt(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')}
      function num(id){return parseFloat(document.getElementById(id).value)}
      function calc(){
        var err=document.getElementById('svp-cmp-err'),out=document.getElementById('svp-cmp-out');
        var a1=num('svp-cmp-a1'),r1=num('svp-cmp-r1'),a2=num('svp-cmp-a2'),r2=num('svp-cmp-r2');
        err.hidden=true;out.hidden=true;
        if(!(a1>0)||!(r1>=0)||!(a2>0)||!(r2>=0)){err.textContent='\u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Please check the values.';err.hidden=false;return}
        var t1=a1*r1,t2=a2*r2;
        document.getElementById('svp-cmp-ta').textContent=fmt(t1);
        document.getElementById('svp-cmp-tb').textContent=fmt(t2);
        document.getElementById('svp-cmp-d').textContent=fmt(Math.abs(t2-t1));
        document.getElementById('svp-cmp-pf').textContent=fmt(r1/9)+' / '+fmt(r2/9);
        var b=document.getElementById('svp-cmp-best');
        if(Math.round(t1)===Math.round(t2)){b.textContent='\u0C30\u0C46\u0C02\u0C21\u0C42 \u0C38\u0C2E\u0C3E\u0C28\u0C02 \u00B7 Same'}
        else if(t1<t2){b.textContent='A \u0C24\u0C15\u0C4D\u0C15\u0C41\u0C35'}
        else{b.textContent='B \u0C24\u0C15\u0C4D\u0C15\u0C41\u0C35'}
        out.hidden=false;
      }
      function sync(a){var s=document.getElementById('svp-compare');if(s&&a)s.hidden=a.hidden}
      function ensure(){
        var a=anchor();if(!a||!a.parentNode)return;
        var s=document.getElementById('svp-compare');
        if(s){sync(a);return}
        s=document.createElement('section');s.id='svp-compare';s.className='svx-card';s.setAttribute('aria-label','Plot comparison');
        s.hidden=a.hidden;
        s.innerHTML='<span class="svx-kicker">Plots \u00B7 Compare</span>'
          +'<h2>Plot Comparison \u00B7 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D\u0C32 \u0C2A\u0C4B\u0C32\u0C3F\u0C15</h2>'
          +'<p class="svx-muted">\u0C30\u0C46\u0C02\u0C21\u0C41 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D\u0C32 \u0C27\u0C30\u0C32\u0C28\u0C41 \u0C2A\u0C4B\u0C32\u0C4D\u0C1A\u0C02\u0C21\u0C3F - \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C27\u0C30, \u0C1A\u0C26\u0C30\u0C2A\u0C41 \u0C05\u0C21\u0C41\u0C17\u0C41 \u0C27\u0C30 \u0C0F\u0C26\u0C3F \u0C24\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Compare two quotes. Indicative only - developer quote is final.</p>'
          +'<label class="svx-field">Plot A area (sq yds) \u00B7 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D A \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C40\u0C30\u0C4D\u0C23\u0C02 (\u0C17\u0C1C\u0C3E\u0C32\u0C41)<input id="svp-cmp-a1" type="number" inputmode="numeric" min="0" placeholder="e.g. 200" value="200"></label>'
          +'<label class="svx-field">Plot A rate (\u20B9 per sq yd) \u00B7 \u0C17\u0C1C\u0C02 \u0C27\u0C30<input id="svp-cmp-r1" type="number" inputmode="numeric" min="0" placeholder="e.g. 25000" value="25000"></label>'
          +'<label class="svx-field">Plot B area (sq yds) \u00B7 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D B \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C40\u0C30\u0C4D\u0C23\u0C02 (\u0C17\u0C1C\u0C3E\u0C32\u0C41)<input id="svp-cmp-a2" type="number" inputmode="numeric" min="0" placeholder="e.g. 267" value="267"></label>'
          +'<label class="svx-field">Plot B rate (\u20B9 per sq yd) \u00B7 \u0C17\u0C1C\u0C02 \u0C27\u0C30<input id="svp-cmp-r2" type="number" inputmode="numeric" min="0" placeholder="e.g. 22000" value="22000"></label>'
          +'<p id="svp-cmp-err" class="svx-err" role="alert" hidden></p>'
          +'<button id="svp-cmp-go" type="button" class="svx-btn">\u0C2A\u0C4B\u0C32\u0C4D\u0C1A\u0C3F \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F \u00B7 Compare</button>'
          +'<div class="svx-emi-out" id="svp-cmp-out" aria-live="polite" hidden>'
          +'<span>\u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C27\u0C30\u0C32\u0C41 \u00B7 Totals</span><span class="svx-big" id="svp-cmp-best"></span>'
          +'<span class="svx-row"><span>Plot A \u00B7 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D A</span><b id="svp-cmp-ta" style="color:#fff"></b></span>'
          +'<span class="svx-row"><span>Plot B \u00B7 \u0C2A\u0C4D\u0C32\u0C3E\u0C1F\u0C4D B</span><b id="svp-cmp-tb" style="color:#fff"></b></span>'
          +'<span class="svx-row"><span>\u0C24\u0C47\u0C21\u0C3E \u00B7 Difference</span><b id="svp-cmp-d" style="color:#fff"></b></span>'
          +'<span class="svx-row"><span>\u0C1A.\u0C05\u0C21\u0C41\u0C17\u0C41 \u0C27\u0C30 A / B \u00B7 Per sq ft</span><b id="svp-cmp-pf" style="color:#fff"></b></span></div>';
        a.parentNode.insertBefore(s,a.nextSibling);
        s.querySelector('#svp-cmp-go').addEventListener('click',calc);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var a=anchor();if(a){ensure();sync(a)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();

    /* Balance transfer savings: outstanding loan + current rate + remaining months + a new rate -> old EMI, new EMI, monthly saving and total interest saved. Injected after the plot-comparison card and follows the EMI tab. Adds only; no storage. */
    (function(){
      function anchor(){return document.getElementById('svp-compare')||document.getElementById('svp-dpplan')||document.getElementById('svx-emi')}
      function fmt(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')}
      function emi(P,ar,n){var r=ar/1200;return P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1)}
      function num(id){return parseFloat(document.getElementById(id).value)}
      function calc(){
        var err=document.getElementById('svp-bt-err'),out=document.getElementById('svp-bt-out');
        var P=num('svp-bt-p'),r1=num('svp-bt-r1'),n=num('svp-bt-n'),r2=num('svp-bt-r2');
        err.hidden=true;out.hidden=true;
        if(!(P>0)||!(r1>0)||r1>50||!(r2>0)||r2>50||!(n>=1)||n>600){err.textContent='\u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Please check the values.';err.hidden=false;return}
        n=Math.round(n);
        var e1=emi(P,r1,n),e2=emi(P,r2,n),save=e1-e2,total=save*n;
        document.getElementById('svp-bt-e1').textContent=fmt(e1);
        document.getElementById('svp-bt-e2').textContent=fmt(e2);
        document.getElementById('svp-bt-tot').textContent=fmt(Math.max(0,total));
        var b=document.getElementById('svp-bt-best');
        b.textContent=save>0?(fmt(save)+'  / \u0C28\u0C46\u0C32'):'\u0C2A\u0C4A\u0C26\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C26\u0C41 \u00B7 No saving';
        out.hidden=false;
      }
      function sync(a){var s=document.getElementById('svp-bt');if(s&&a)s.hidden=a.hidden}
      function ensure(){
        var a=anchor();if(!a||!a.parentNode)return;
        var s=document.getElementById('svp-bt');
        if(s){sync(a);return}
        s=document.createElement('section');s.id='svp-bt';s.className='svx-card';s.setAttribute('aria-label','Balance transfer savings');
        s.hidden=a.hidden;
        s.innerHTML='<span class="svx-kicker">Home Loan \u00B7 Balance transfer</span>'
          +'<h2>Balance Transfer Savings \u00B7 \u0C2C\u0C4D\u0C2F\u0C3E\u0C32\u0C46\u0C28\u0C4D\u0C38\u0C4D \u0C1F\u0C4D\u0C30\u0C3E\u0C28\u0C4D\u0C38\u0C4D\u0C2B\u0C30\u0C4D \u0C2A\u0C4A\u0C26\u0C41\u0C2A\u0C41</h2>'
          +'<p class="svx-muted">\u0C2E\u0C40 \u0C32\u0C4B\u0C28\u0C4D\u200C\u0C28\u0C41 \u0C24\u0C15\u0C4D\u0C15\u0C41\u0C35 \u0C35\u0C21\u0C4D\u0C21\u0C40\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C3F\u0C38\u0C4D\u0C24\u0C47 \u0C28\u0C46\u0C32\u0C15\u0C41 \u0C0E\u0C02\u0C24 \u0C06\u0C26\u0C3E \u0C05\u0C35\u0C41\u0C24\u0C41\u0C02\u0C26\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. See the monthly saving if you move the loan to a lower rate. Indicative only - bank charges are extra and sanction is the bank\u2019s call.</p>'
          +'<label class="svx-field">Outstanding loan (\u20B9) \u00B7 \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F\u0C28 \u0C32\u0C4B\u0C28\u0C4D<input id="svp-bt-p" type="number" inputmode="numeric" min="0" placeholder="e.g. 2000000" value="2000000"></label>'
          +'<label class="svx-field">Current interest rate (%) \u00B7 \u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24 \u0C35\u0C21\u0C4D\u0C21\u0C40 \u0C30\u0C47\u0C1F\u0C41<input id="svp-bt-r1" type="number" inputmode="decimal" min="0" step="0.05" placeholder="e.g. 9.5" value="9.5"></label>'
          +'<label class="svx-field">Remaining tenure (months) \u00B7 \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F\u0C28 \u0C15\u0C3E\u0C32\u0C02 (\u0C28\u0C46\u0C32\u0C32\u0C41)<input id="svp-bt-n" type="number" inputmode="numeric" min="1" placeholder="e.g. 120" value="120"></label>'
          +'<label class="svx-field">New interest rate (%) \u00B7 \u0C15\u0C4A\u0C24\u0C4D\u0C24 \u0C35\u0C21\u0C4D\u0C21\u0C40 \u0C30\u0C47\u0C1F\u0C41<input id="svp-bt-r2" type="number" inputmode="decimal" min="0" step="0.05" placeholder="e.g. 8.5" value="8.5"></label>'
          +'<p id="svp-bt-err" class="svx-err" role="alert" hidden></p>'
          +'<button id="svp-bt-go" type="button" class="svx-btn">\u0C32\u0C46\u0C15\u0C4D\u0C15 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F \u00B7 Calculate</button>'
          +'<div class="svx-emi-out" id="svp-bt-out" aria-live="polite" hidden>'
          +'<span>EMI \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C4A\u0C26\u0C41\u0C2A\u0C41 \u00B7 EMI and savings</span><span class="svx-big" id="svp-bt-best"></span>'
          +'<span class="svx-row"><span>\u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24 EMI \u00B7 Current EMI</span><b id="svp-bt-e1" style="color:#fff"></b></span>'
          +'<span class="svx-row"><span>\u0C15\u0C4A\u0C24\u0C4D\u0C24 EMI \u00B7 New EMI</span><b id="svp-bt-e2" style="color:#fff"></b></span>'
          +'<span class="svx-row"><span>\u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C35\u0C21\u0C4D\u0C21\u0C40 \u0C2A\u0C4A\u0C26\u0C41\u0C2A\u0C41 \u00B7 Total interest saved</span><b id="svp-bt-tot" style="color:#fff"></b></span></div>';
        a.parentNode.insertBefore(s,a.nextSibling);
        s.querySelector('#svp-bt-go').addEventListener('click',calc);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var a=anchor();if(a){ensure();sync(a)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();

    /* Tenure planner: loan amount + rate + the EMI you can pay -> months to repay, years and months, total paid and total interest. Injected after the balance-transfer card and follows the EMI tab. Adds only; no storage. */
    (function(){
      function anchor(){return document.getElementById('svp-bt')||document.getElementById('svp-compare')||document.getElementById('svx-emi')}
      function fmt(n){return '\u20B9'+Math.round(n).toLocaleString('en-IN')}
      function num(id){return parseFloat(document.getElementById(id).value)}
      function calc(){
        var err=document.getElementById('svp-tn-err'),out=document.getElementById('svp-tn-out');
        var P=num('svp-tn-p'),rate=num('svp-tn-r'),e=num('svp-tn-e');
        err.hidden=true;out.hidden=true;
        if(!(P>0)||!(rate>0)||rate>50||!(e>0)){err.textContent='\u0C35\u0C3F\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C38\u0C30\u0C3F\u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Please check the values.';err.hidden=false;return}
        var r=rate/1200,monthInt=P*r;
        if(e<=monthInt){err.textContent='EMI \u0C28\u0C46\u0C32\u0C35\u0C3E\u0C30\u0C40 \u0C35\u0C21\u0C4D\u0C21\u0C40 \u0C15\u0C02\u0C1F\u0C47 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35 \u0C09\u0C02\u0C21\u0C3E\u0C32\u0C3F. EMI must be more than the monthly interest.';err.hidden=false;return}
        var m=Math.ceil(-Math.log(1-monthInt/e)/Math.log(1+r));
        document.getElementById('svp-tn-big').textContent=Math.floor(m/12)+' \u0C38\u0C02. '+String(m%12)+' \u0C28\u0C46.';
        document.getElementById('svp-tn-mons').textContent=String(m);
        document.getElementById('svp-tn-tot').textContent=fmt(m*e);
        document.getElementById('svp-tn-int').textContent=fmt(m*e-P);
        out.hidden=false;
      }
      function sync(a){var s=document.getElementById('svp-tenure');if(s&&a)s.hidden=a.hidden}
      function ensure(){
        var a=anchor();if(!a||!a.parentNode)return;
        var s=document.getElementById('svp-tenure');
        if(s){sync(a);return}
        s=document.createElement('section');s.id='svp-tenure';s.className='svx-card';s.setAttribute('aria-label','Loan tenure planner');
        s.hidden=a.hidden;
        s.innerHTML='<span class="svx-kicker">Home Loan \u00B7 Tenure</span>'
          +'<h2>Loan Tenure Planner \u00B7 \u0C32\u0C4B\u0C28\u0C4D \u0C0E\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C24\u0C40\u0C30\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F</h2>'
          +'<p class="svx-muted">\u0C28\u0C46\u0C32\u0C15\u0C41 \u0C0E\u0C02\u0C24 \u0C15\u0C1F\u0C4D\u0C1F\u0C17\u0C32\u0C30\u0C4B \u0C07\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F - \u0C32\u0C4B\u0C28\u0C4D \u0C0E\u0C28\u0C4D\u0C28\u0C3F \u0C28\u0C46\u0C32\u0C32\u0C4D\u0C32\u0C4B \u0C24\u0C40\u0C30\u0C41\u0C24\u0C41\u0C02\u0C26\u0C4B \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F. Enter the EMI you can pay to see how long the loan takes. Indicative only.</p>'
          +'<label class="svx-field">Loan amount (\u20B9) \u00B7 \u0C32\u0C4B\u0C28\u0C4D \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02<input id="svp-tn-p" type="number" inputmode="numeric" min="0" placeholder="e.g. 2000000" value="2000000"></label>'
          +'<label class="svx-field">Interest rate (%) \u00B7 \u0C35\u0C21\u0C4D\u0C21\u0C40 \u0C30\u0C47\u0C1F\u0C41 (%)<input id="svp-tn-r" type="number" inputmode="decimal" min="0" step="0.05" placeholder="e.g. 9" value="9"></label>'
          +'<label class="svx-field">EMI you can pay (\u20B9) \u00B7 \u0C28\u0C46\u0C32\u0C15\u0C41 \u0C15\u0C1F\u0C4D\u0C1F\u0C17\u0C32 EMI<input id="svp-tn-e" type="number" inputmode="numeric" min="0" placeholder="e.g. 25000" value="25000"></label>'
          +'<p id="svp-tn-err" class="svx-err" role="alert" hidden></p>'
          +'<button id="svp-tn-go" type="button" class="svx-btn">\u0C32\u0C46\u0C15\u0C4D\u0C15 \u0C1A\u0C42\u0C21\u0C02\u0C21\u0C3F \u00B7 Calculate</button>'
          +'<div class="svx-emi-out" id="svp-tn-out" aria-live="polite" hidden>'
          +'<span>\u0C24\u0C40\u0C30\u0C47 \u0C15\u0C3E\u0C32\u0C02 \u00B7 Time to repay</span><span class="svx-big" id="svp-tn-big"></span>'
          +'<span class="svx-row"><span>\u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C28\u0C46\u0C32\u0C32\u0C41 \u00B7 Months</span><b id="svp-tn-mons" style="color:#fff"></b></span>'
          +'<span class="svx-row"><span>\u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C15\u0C1F\u0C4D\u0C1F\u0C47\u0C26\u0C3F \u00B7 Total paid</span><b id="svp-tn-tot" style="color:#fff"></b></span>'
          +'<span class="svx-row"><span>\u0C35\u0C21\u0C4D\u0C21\u0C40 \u00B7 Total interest</span><b id="svp-tn-int" style="color:#fff"></b></span></div>';
        a.parentNode.insertBefore(s,a.nextSibling);
        s.querySelector('#svp-tn-go').addEventListener('click',calc);
      }
      var pend=false;
      new MutationObserver(function(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{var a=anchor();if(a){ensure();sync(a)}}catch(x){}},250)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style','class']});
      ensure();
    })();
