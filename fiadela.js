(() => {
"use strict";
const $ = i => document.getElementById(i), D = document, R = D.documentElement;
const T = (g, e) => `<span lang="gl">${g}</span><span lang="es">${e === undefined ? g : e}</span>`;
const L = () => R.dataset.l === "es" ? 1 : 0, t = (g, e) => L() ? e : g;
const nf = (x, d = 0) => { const p = x.toFixed(d).split("."); return p[0].replace(/\B(?=(\d{3})+$)/g, ".") + (p[1] && +p[1] ? "," + p[1] : ""); };
const AZ = "#12336F", GR = "#6B1204", SAL = "#FFD6CA", X = [33, 117.7, 202.3, 287];
const raias = (k, v, d, f) => { let h = ""; for (let i = 0; i < Math.min(k, 4); i++) h += `<path stroke="${v}" d="M${X[i]} 33V287"/>`; if (k > 4) h += `<path stroke="${f}" stroke-width="56" d="M33 287 287 33"/><path stroke="${d}" d="M33 287 287 33"/>`; return `<svg viewBox="14 14 292 292" stroke-width="38" stroke-linecap="round" aria-hidden="true">${h}</svg>`; };
const conta = (n, v, d, f) => { let s = ""; for (; n > 0; n -= 5) s += raias(Math.min(5, n), v, d, f); return s; };
D.querySelectorAll("[data-fijo]").forEach(e => e.innerHTML = conta(+e.dataset.fijo, AZ, GR, "#fff"));
const mb = $("menu-b"), nav = D.querySelector("nav");
const pecha = () => { nav.classList.remove("aberto"); mb.setAttribute("aria-expanded", "false"); };
mb.addEventListener("click", () => mb.setAttribute("aria-expanded", nav.classList.toggle("aberto")));
nav.addEventListener("click", pecha);
D.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("aberto")) { pecha(); mb.focus(); } });
D.addEventListener("click", e => { if (!e.target.closest("header")) pecha(); });

/* ---------- Idioma, en todas as páxinas ---------- */
let propio = () => {};
const ligar = () => D.querySelectorAll("a[href]").forEach(a => { const m = /^(demo-[\w-]+?|index|newsletter|aviso-legal|privacidad)(-gl)?\.html(?:\?l=\w+)?(#.*)?$/.exec(a.getAttribute("href")); if (m) a.setAttribute("href", m[1].startsWith("demo-") ? m[1] + (L() ? "" : "-gl") + ".html" : `${m[1]}.html?l=${R.dataset.l}${m[3] || ""}`); });
function idioma(l) {
  R.lang = R.dataset.l = l; const d = R.dataset; D.title = l === "es" ? d.tEs : d.tGl; D.querySelector("[name=description]").content = l === "es" ? d.dEs : d.dGl;
  D.querySelectorAll("[data-set]").forEach(x => x.setAttribute("aria-pressed", x.dataset.set === l));
  D.querySelectorAll("[data-aria]").forEach(x => x.setAttribute("aria-label", x.dataset.aria.split("||")[L()])); propio(); ligar();
}
D.querySelector(".lg").addEventListener("click", e => { const x = e.target.closest("[data-set]"); if (!x) return; idioma(x.dataset.set); history.replaceState(null, "", location.pathname + "?l=" + x.dataset.set + location.hash); });
if (!$("tacha")) return idioma(R.dataset.l);

/* ---------- Portada: tachar as catro tarefas debuxa o logo ---------- */
const OP = [
  [["Pasar facturas a man", "Pasar facturas a mano"], ["Copiar datos ao Excel", "Copiar datos al Excel"], ["Cotexar albarás", "Cotejar albaranes"]],
  [["Pedir papeis", "Pedir papeles"], ["Dar citas"], ["Buscar correos"]],
  [["Confirmar mesas"], ["Facer orzamentos", "Hacer presupuestos"], ["Pasar pedidos"]],
  [["Responder o mesmo", "Responder lo mismo"], ["Coller o teléfono", "Coger el teléfono"], ["Actualizar a web", "Actualizar la web"]]];
const elix = [0, 0, 0, 0], YT = [212, 146, 288, 288];
const ts = o => `<tspan lang="gl">${o[0]}</tspan><tspan lang="es">${o[1] || o[0]}</tspan>`;
$("raias").innerHTML = X.map((x, i) => `<g class="raia" data-r="${i}" role="button" tabindex="0"><path d="M${x} 33V287"/><g transform="translate(${x + 5} ${YT[i]}) rotate(-90)"><text>${ts(OP[i][0])}</text></g></g>`).join("");
const cambia = g => { const i = +g.dataset.r; elix[i] = (elix[i] + 1) % OP[i].length; g.querySelector("text").innerHTML = ts(OP[i][elix[i]]); };
$("raias").addEventListener("click", e => { const g = e.target.closest(".raia"); if (g) cambia(g); });
$("raias").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cambia(e.target.closest(".raia")); } });
const ta = $("tacha"), tir = $("tirador"), lenzo = $("lenzo"), nota = $("tacha-nota"); let av = 0, arr = false;
const pon = p => { av = p; tir.setAttribute("transform", `translate(${33 + 254 * p} ${287 - 254 * p})`); for (const i of ["risco", "risco-f"]) $(i).style.strokeDashoffset = 1 - p; };
const feito = si => {
  ta.classList.remove("andando"); ta.classList.toggle("feito", si); pon(si ? 1 : 0);
  nota.innerHTML = si ? T("catro menos", "cuatro menos") : T("arrastra para tachalas", "arrastra para tacharlas");
  $("tachar").innerHTML = si ? T("Outra vez", "Otra vez") : T("Táchaas por min", "Táchalas por mí"); $("contalas").hidden = !si;
};
const punto = (svg, e) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
tir.addEventListener("pointerdown", e => { arr = true; tir.setPointerCapture(e.pointerId); ta.classList.add("andando"); e.preventDefault(); });
tir.addEventListener("pointermove", e => { if (!arr) return; const q = punto(lenzo, e); pon(Math.max(0, Math.min(1, ((q.x - 33) + (287 - q.y)) / 508))); if (av > .93) { arr = false; feito(true); } });
["pointerup", "pointercancel"].forEach(n => tir.addEventListener(n, () => { if (arr) { arr = false; feito(false); } }));
$("tachar").addEventListener("click", () => {
  if (ta.classList.contains("feito")) return feito(false);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return feito(true);
  ta.classList.add("andando"); const t0 = performance.now();
  const paso = n => { const p = Math.min(1, (n - t0) / 550); pon(p * p * (3 - 2 * p)); p < 1 ? requestAnimationFrame(paso) : feito(true); }; requestAnimationFrame(paso);
});
$("contalas").addEventListener("click", () => { const q = [...elix]; pide(() => { const l = OP.map((o, i) => b(o[q[i]], L())).map(s => s[0].toLowerCase() + s.slice(1)); return l.slice(0, 3).join(", ") + t(" e ", " y ") + l[3]; }, 0); });
feito(false);

/* ---------- Negocios ---------- */
const S = [
{n:["Almacén ou distribución","Almacén o distribución"],q:["Cotexo albarás e facturas a man, e os erros aparecen cando xa paguei.","Cotejo albaranes y facturas a mano, y los errores aparecen cuando ya he pagado."],c:["Pagas dúas veces: o tempo de comprobar e o erro que se escapa.","Pagas dos veces: el tiempo de comprobar y el error que se escapa."],f:["O pedido, o albará e a factura compáranse sós, e ti só ves os que non cadran.","El pedido, el albarán y la factura se comparan solos, y tú solo ves los que no cuadran."],y:["Ti decides que se reclama e que se paga.","Tú decides qué se reclama y qué se paga."],t:["cotexar albarás con facturas","cotejar albaranes con facturas"],v:[10,60],
 u:["demo-almacen.html","Probar a demo","Probar la demo"],d:"M28 14H122L138 42H12ZM12 42a12 12 0 0 0 25 0a12 12 0 0 0 25 0a12 12 0 0 0 26 0a12 12 0 0 0 25 0a12 12 0 0 0 25 0M20 54V102H130V54M34 68H62V88H34ZM88 102V68H112V102"},
{n:["Asesoría ou xestoría","Asesoría o gestoría"],q:["Cada trimestre volvo pedir os mesmos papeis aos mesmos clientes.","Cada trimestre vuelvo a pedir los mismos papeles a los mismos clientes."],c:["As horas vanse en perseguir, e o traballo de verdade queda para a última semana.","Las horas se van en perseguir, y el trabajo de verdad queda para la última semana."],f:["Unha lista que sabe que lle falta a cada cliente, deixa escrito o recordatorio e avísate cando está todo.","Una lista que sabe qué le falta a cada cliente, deja escrito el recordatorio y te avisa cuando está todo."],y:["Revisas e presentas ti. Nada sae sen o teu visto bo.","Revisas y presentas tú. Nada sale sin tu visto bueno."],t:["pedir documentos aos clientes","pedir documentos a los clientes"],v:[5,50],
 u:["demo-asesoria.html","Probar a demo","Probar la demo"],d:"M35 8H92L115 32V102H35ZM92 8V32H115M50 50H98M50 66H98M50 82H78"},
{n:["Taller"],q:["Soa o teléfono e teño as mans no motor. Cando devolvo a chamada, xa foron a outro.","Suena el teléfono y tengo las manos en el motor. Cuando devuelvo la llamada, ya se han ido a otro."],c:["Cada interrupción para o traballo, e cada chamada perdida pode ser un cliente menos.","Cada interrupción para el trabajo, y cada llamada perdida puede ser un cliente menos."],f:["As citas pídense soas e as preguntas de sempre, como horario ou se o coche está listo, respóndense con mensaxes aprobadas por ti.","Las citas se piden solas y las preguntas de siempre, como el horario o si el coche está listo, se responden con mensajes aprobados por ti."],y:["O diagnóstico e o orzamento seguen sendo teus.","El diagnóstico y el presupuesto siguen siendo tuyos."],t:["coller chamadas para dar cita","coger llamadas para dar cita"],v:[4,45],
 u:["demo-presupuestos.html","Probar unha demo de orzamentos","Probar una demo de presupuestos"],d:"M28 82H12C8 60 20 54 38 52C50 30 60 24 82 24C104 24 112 34 120 52C138 56 142 66 138 82H122M28 82a14 14 0 1 0 28 0a14 14 0 1 0-28 0M56 82H94M94 82a14 14 0 1 0 28 0a14 14 0 1 0-28 0M80 24V52M44 52H116"},
{n:["Restaurante"],q:["As reservas chegan por teléfono, WhatsApp e Instagram, e sempre se perde algunha.","Las reservas llegan por teléfono, WhatsApp e Instagram, y siempre se pierde alguna."],c:["En pleno servizo ninguén pode atender tres sitios, e unha mesa baleira xa non se recupera.","En pleno servicio nadie puede atender tres sitios, y una mesa vacía ya no se recupera."],f:["Todas as reservas nunha soa folla, co recordatorio preparado para o día antes.","Todas las reservas en una sola hoja, con el recordatorio preparado para el día antes."],y:["As alerxias confírmaas sempre unha persoa.","Las alergias las confirma siempre una persona."],t:["apuntar e confirmar reservas","apuntar y confirmar reservas"],v:[3,80],
 u:["demo-restaurante.html","Probar a demo","Probar la demo"],d:"M50 56a40 40 0 1 0 80 0a40 40 0 1 0-80 0M66 56a24 24 0 1 0 48 0a24 24 0 1 0-48 0M18 12V34C18 46 34 46 34 34V12M26 12V100"},
{n:["Perruquería","Peluquería"],q:["Cada tarde escribo unha a unha ás citas do día seguinte, e aínda así hai quen non vén.","Cada tarde escribo una a una a las citas del día siguiente, y aun así hay quien no viene."],c:["Un oco baleiro xa non se cobra, e o tempo de escribir sae do teu descanso.","Un hueco vacío ya no se cobra, y el tiempo de escribir sale de tu descanso."],f:["Os recordatorios quedan preparados cada día, e ves nunha lista quen confirmou e que ocos quedan libres.","Los recordatorios quedan preparados cada día, y ves en una lista quién ha confirmado y qué huecos quedan libres."],y:["Ti das o visto bo ás mensaxes e decides a quen lle ofreces o oco.","Tú das el visto bueno a los mensajes y decides a quién le ofreces el hueco."],t:["confirmar as citas do día seguinte","confirmar las citas del día siguiente"],v:[4,40],
 u:["demo-restaurante.html","Probar unha demo de reservas","Probar una demo de reservas"],d:"M14 30a16 16 0 1 0 32 0a16 16 0 1 0-32 0M14 82a16 16 0 1 0 32 0a16 16 0 1 0-32 0M43 39L136 92M43 73L136 20"},
{n:["Casa rural"],q:["Case todo me entra por portais con comisión, porque a miña web non a atopa ninguén.","Casi todo me entra por portales con comisión, porque mi web no la encuentra nadie."],c:["Pagas por cada reserva e contestas unha e outra vez as mesmas preguntas.","Pagas por cada reserva y contestas una y otra vez las mismas preguntas."],f:["Unha web túa, clara no móbil, con fotos, prezos, respostas ás preguntas de sempre e un xeito directo de reservar.","Una web tuya, clara en el móvil, con fotos, precios, respuestas a las preguntas de siempre y una forma directa de reservar."],y:["O dominio e as contas están ao teu nome.","El dominio y las cuentas están a tu nombre."],t:["contestar as mesmas preguntas","contestar las mismas preguntas"],v:[5,35],
 u:["#r-riquina","Ver un reel de aloxamento","Ver un reel de alojamiento"],d:"M12 54L75 10L138 54M28 46V102H122V46M64 102V66H88V102M38 60H54V78H38ZM100 60H112"}];
const b = (a, i) => a[i] === undefined ? a[0] : a[i], TT = a => T(a[0], a[1]);
const C = [["min",1,60,1,["Minutos cada vez"],v=>v+" min"],["n",1,120,1,["Veces por semana"],v=>v],["eu",10,45,1,["O que custa unha hora de quen o fai","Lo que cuesta una hora de quien lo hace"],v=>v+" €"],["pc",10,90,5,["Parte que se podería automatizar","Parte que se podría automatizar"],v=>v+" %"]];
const st = { s: 0, min: 10, n: 60, eu: 18, pc: 60, nom: "", neg: 0, tar: "", own: 0, auto: null, quero: 0 };
$("tabs").innerHTML = S.map((s, i) => `<button type="button" data-i="${i}">${TT(s.n)}</button>`).join("");
$("ctl").innerHTML = C.map(c => `<label><span class="r"><span>${TT(c[4])}</span><output id="o-${c[0]}"></output></span><input type="range" id="${c[0]}" min="${c[1]}" max="${c[2]}" step="${c[3]}"></label>`).join("");
function caso() {
  const s = S[st.s];
  for (const x of $("tabs").children) x.setAttribute("aria-pressed", +x.dataset.i === st.s);
  $("case").innerHTML = `<div class="p"><p class="k">${T("O que nos podería contar", "Lo que nos podría contar")}</p><blockquote>«${TT(s.q)}»</blockquote><p>${TT(s.c)}</p><svg class="debuxo" viewBox="0 0 150 110" aria-hidden="true"><path pathLength="1" d="${s.d}"/></svg></div><div class="s"><div><p class="k">${T("Como o resolveriamos", "Cómo lo resolveríamos")}</p><p class="gr">${TT(s.f)}</p></div><div><p class="k">${T("O que segue na túa man", "Lo que sigue en tu mano")}</p><p>${TT(s.y)}</p></div><p class="ligs"><a class="btn claro" href="${s.u[0]}">${T(s.u[1], s.u[2])}</a><a class="lig" href="#calculadora">${T("Calcular canto custa", "Calcular cuánto cuesta")}</a></p></div>`; ligar();
}
$("tabs").addEventListener("click", e => { const x = e.target.closest("[data-i]"); if (!x) return; st.s = st.neg = +x.dataset.i; [st.min, st.n] = S[st.s].v; st.own = 0; if (st.auto && !st.quero) { st.auto = null; st.tar = $("tar").value = ""; } caso(); calcula(); opcions(); mensaxe(); });

/* ---------- Calculadora ---------- */
const hs = x => nf(x) + (nf(x) === "1" ? " hora" : " horas");
function calcula() {
  for (const c of C) { $(c[0]).value = st[c[0]]; $("o-" + c[0]).textContent = c[5](st[c[0]]); }
  $("task").innerHTML = TT(S[st.s].t);
  const hw = st.min * st.n / 60, h = hw * 46, rh = h * st.pc / 100, m = h / 12, k = Math.round(m), cap = Math.min(k, 60);
  $("eur").textContent = nf(h * st.eu) + " €";
  $("hrs").innerHTML = T(`${hs(h)} de traballo, ${nf(m, 1) === "1" ? "unha" : "unhas " + nf(m, 1)} ao mes`, `${hs(h)} de trabajo, ${nf(m, 1) === "1" ? "una" : "unas " + nf(m, 1)} al mes`);
  $("tally").innerHTML = conta(cap, "#fff", SAL, AZ) + (k > 60 ? `<b style="align-self:center">+${k - 60}</b>` : "");
  const euros = rh * st.eu, gr = hw >= 8, q = P[gr ? "tareas" : "pequeno"], total = q.h * q.f.reduce((a, f) => a + f[2], 0), me = Math.ceil(total / (euros / 12) - 1e-9), neto = euros - q.s[0] * 12, mq = Math.ceil(total / (neto / 12) - 1e-9);
  const non = hw < 2 || me > 24, pz = nf(total) + " €", mes = m => m === 1 ? t("nun mes", "en un mes") : t("nuns ", "en unos ") + m + " meses";
  const am = l => { const d = R.dataset.l; R.dataset.l = l; const s = [mes(me), neto > 0 && mq <= 60 ? mes(mq) : ""]; R.dataset.l = d; return s; }, [g, e] = [am("gl"), am("es")];
  $("ver").innerHTML = T(`Automatizando o ${st.pc} %, recuperarías <b>${nf(rh)} horas e ${nf(euros)} € ao ano</b> para dedicalos ao teu negocio.`, `Automatizando el ${st.pc} %, recuperarías <b>${nf(rh)} horas y ${nf(euros)} € al año</b> para dedicarlos a tu negocio.`);
  $("recupera").innerHTML = non ? T('<b>Probablemente non che compensa encargalo.</b> Busca unha tarefa que se repita máis ou, se queredes facelo vós, mira a <a href="#formacion">formación</a>.', '<b>Probablemente no te compensa encargarlo.</b> Busca una tarea que se repita más o, si queréis hacerlo vosotros, mira la <a href="#formacion">formación</a>.')
    : T(`${gr ? 'Con estas horas encaixa o <a href="#prezos">proxecto completo</a>' : 'Con menos de 8 horas á semana, mellor un <a href="#prezos">encargo pequeno</a>'}: ${pz} sen IVE, que recuperarías <b>${g[0]}</b>. ${g[1] ? `Coa cota de seguimento, de ${q.s[0]} € ao mes, ${g[1]}.` : `A cota de seguimento, de ${q.s[0]} € ao mes, non che compensaría.`}`,
        `${gr ? 'Con estas horas encaja el <a href="#prezos">proyecto completo</a>' : 'Con menos de 8 horas a la semana, mejor un <a href="#prezos">encargo pequeño</a>'}: ${pz} sin IVA, que recuperarías <b>${e[0]}</b>. ${e[1] ? `Con la cuota de seguimiento, de ${q.s[0]} € al mes, ${e[1]}.` : `La cuota de seguimiento, de ${q.s[0]} € al mes, no te compensaría.`}`);
}
$("ctl").addEventListener("input", e => { st[e.target.id] = +e.target.value; st.own = 1; calcula(); mensaxe(); });

/* ---------- Reels, carrusel ---------- */
const videos = [...D.querySelectorAll("video")];
videos.forEach(v => v.addEventListener("play", () => videos.forEach(o => o !== v && o.pause())));
const reels = () => D.querySelectorAll("[data-reel]").forEach(v => { const n = v.dataset.reel + (L() ? "-es" : "-gl"); if (v.dataset.n === n) return; v.dataset.n = n; v.poster = n + ".jpg"; v.src = n + ".mp4"; });
const cr = $("cremalleira"); let cx = null, cs = 0;
cr.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; cx = e.clientX; cs = cr.scrollLeft; cr.setPointerCapture(e.pointerId); cr.classList.add("colle"); });
cr.addEventListener("pointermove", e => { if (cx !== null) cr.scrollLeft = cs + cx - e.clientX; });
["pointerup", "pointercancel"].forEach(n => cr.addEventListener(n, () => { cx = null; cr.classList.remove("colle"); }));

/* ---------- Prezos, sen IVE ---------- */
const DG = ["Diagnóstico"], LZ = ["Lanzamento", "Lanzamiento"], CP = ["Construción e proba", "Construcción y prueba"];
const P = {
 tareas: { h: 80, n: ["Automatizar unha tarefa", "Automatizar una tarea"], m: ["automatizar unha tarefa", "automatizar una tarea"], s: [120, "1,5 h"], c: ["Exemplo: unha tarefa de 8 horas á semana ou máis, como cotexar os albarás dun almacén.", "Ejemplo: una tarea de 8 horas a la semana o más, como cotejar los albaranes de un almacén."], f: [
  [DG, ["Unha páxina: se compensa, que tarefa e canto aforraría.", "Una página: si compensa, qué tarea y cuánto ahorraría."], 4],
  [["Medición e deseño", "Medición y diseño"], ["A tarefa medida, o esquema do proceso e o contrato de datos asinado.", "La tarea medida, el esquema del proceso y el contrato de datos firmado."], 18],
  [CP, ["A comparación de tempo e erros, antes e despois.", "La comparación de tiempo y errores, antes y después."], 21],
  [LZ, ["A automatización en uso e unha guía de dúas páxinas.", "La automatización en uso y una guía de dos páginas."], 6]] },
 pequeno: { h: 80, n: ["Un encargo pequeno", "Un encargo pequeño"], m: ["un encargo pequeno para automatizar parte dunha tarefa", "un encargo pequeño para automatizar parte de una tarea"], s: [120, "1,5 h"], c: ["Exemplo: unha parte dunha tarefa de entre 2 e 8 horas á semana, cun programa que xa usas.", "Ejemplo: una parte de una tarea de entre 2 y 8 horas a la semana, con un programa que ya usas."], f: [
  [DG, ["Unha páxina: se compensa, que parte e canto aforraría.", "Una página: si compensa, qué parte y cuánto ahorraría."], 4],
  [["Deseño", "Diseño"], ["O esquema do que se fai e do que non, e o contrato de datos asinado.", "El esquema de lo que se hace y lo que no, y el contrato de datos firmado."], 3],
  [CP, ["A parte elixida funcionando con casos teus.", "La parte elegida funcionando con casos tuyos."], 9],
  [LZ, ["A automatización en uso e unha guía dunha páxina.", "La automatización en uso y una guía de una página."], 2]] },
 web: { h: 75, n: ["Crear a túa web", "Crear tu web"], m: ["crear a miña web", "crear mi web"], s: [75, "1 h"], c: ["Exemplo: ata cinco páxinas e un formulario. Unha tenda, os pagos ou as reservas levan outro orzamento.", "Ejemplo: hasta cinco páginas y un formulario. Una tienda, los pagos o las reservas llevan otro presupuesto."], f: [
  [DG, ["A lista pechada de páxinas e de datos que recolle.", "La lista cerrada de páginas y de datos que recoge."], 4],
  [["Deseño", "Diseño"], ["O deseño aprobado antes de construír.", "El diseño aprobado antes de construir."], 8],
  [CP, ["A web nun enderezo privado, coa seguridade revisada.", "La web en una dirección privada, con la seguridad revisada."], 9],
  [LZ, ["A web publicada e as claves nas túas mans.", "La web publicada y las claves en tus manos."], 3]] } };
let pa, ph, pf;
const suma = () => ph.reduce((a, h, i) => i <= pf ? a + h : a, 0);
function prezo() {
  const n = suma(), base = n * pa.h; let l = `<tr><th scope="row">${T("Primeira conversa", "Primera conversación")}</th><td>30 min</td><td>${T("De balde", "Gratis")}</td></tr>`;
  pa.f.forEach((f, i) => { const li = $("p-fases").children[i], si = i <= pf, r = li.querySelector("[type=range]"); li.classList.toggle("fora", !si); li.querySelector("[type=checkbox]").checked = si; r.disabled = !si; r.setAttribute("aria-label", t("Horas de ", "Horas de ") + b(f[0], L()).toLowerCase()); li.querySelector("output").textContent = ph[i] + " h"; if (si) l += `<tr><th scope="row">${TT(f[0])}</th><td>${ph[i]} h</td><td>${nf(ph[i] * pa.h)} €</td></tr>`; });
  $("p-linas").innerHTML = l; $("p-raias").innerHTML = conta(n, AZ, GR, "#fff");
  $("p-horas").innerHTML = n ? T(`${hs(n)} a ${pa.h} €`) : T("Marca polo menos unha fase para pedir un orzamento.", "Marca al menos una fase para pedir un presupuesto."); $("p-pedir").hidden = !n;
  $("p-total").textContent = $("p-flota").textContent = nf(base) + " €";
  $("p-ive").innerHTML = T(`${nf(base * 1.21, 2)} € con IVE`, `${nf(base * 1.21, 2)} € con IVA`);
}
function proxecto(k) {
  pa = P[k]; ph = pa.f.map(f => f[2]); pf = ph.length - 1;
  $("p-fases").innerHTML = pa.f.map(f => `<li><label class="p-fase"><input type="checkbox" checked><span><strong>${TT(f[0])}</strong>${TT(f[1])}</span></label><div class="p-mando"><input type="range" min="1" max="${f[2] * 3}" value="${f[2]}"><output></output></div></li>`).join("");
  [...$("p-fases").children].forEach((li, i) => { li.querySelector("[type=range]").addEventListener("input", e => { ph[i] = +e.target.value; prezo(); }); li.querySelector("[type=checkbox]").addEventListener("change", e => { pf = e.target.checked ? i : i - 1; prezo(); }); });
  $("p-caso").innerHTML = TT(pa.c); $("p-nome").innerHTML = TT(pa.n);
  $("p-segue").innerHTML = T(`O <a href="#seguimento">seguimento</a> vai á parte e non ten data de fin: ${pa.s[0]} € ao mes (ata ${pa.s[1]}). Déixalo cando queiras.`, `El <a href="#seguimento">seguimiento</a> va aparte y no tiene fecha de fin: ${pa.s[0]} € al mes (hasta ${pa.s[1]}). Lo dejas cuando quieras.`); prezo();
}
D.querySelectorAll("[name=proxecto]").forEach(r => r.addEventListener("change", () => proxecto(r.value)));
$("p-volver").addEventListener("click", () => proxecto(D.querySelector("[name=proxecto]:checked").value));
$("p-pedir").addEventListener("click", () => { const p = pa, n = suma(), i = pf; pide(() => { const f = b(p.f[i][0], L()).toLowerCase(), x = b(p.m, L()); return i === p.f.length - 1 ? t(`${x}, con todas as fases: ${hs(n)}, ${nf(n * p.h)} € sen IVE`, `${x}, con todas las fases: ${hs(n)}, ${nf(n * p.h)} € sin IVA`) : t(`${x}, ata a fase de ${f}: ${hs(n)}, ${nf(n * p.h)} € sen IVE`, `${x}, hasta la fase de ${f}: ${hs(n)}, ${nf(n * p.h)} € sin IVA`); }, 1); });

/* ---------- O fío: do nobelo á liña ---------- */
const PS = [[["Falamos","Hablamos"],["Cóntasnos como traballas e que che quita tempo.","Nos cuentas cómo trabajas y qué te quita tiempo."]],[["Medimos"],["Vemos canto custa hoxe a tarefa. Se non compensa cambiala, paramos aquí.","Vemos cuánto cuesta hoy la tarea. Si no compensa cambiarla, paramos aquí."]],[["Deseñamos","Diseñamos"],["Ensinámosche como quedaría antes de construílo.","Te enseñamos cómo quedaría antes de construirlo."]],[["Construímos e probamos","Construimos y probamos"],["Próbase con casos teus e corríxese o que falle.","Se prueba con casos tuyos y se corrige lo que falle."]],[["Lanzamos"],["Ponse en marcha e aprende a usalo quen o vai usar.","Se pone en marcha y aprende a usarlo quien lo va a usar."]],[["Seguimos contigo"],["Vixiamos, axustamos e comparamos co que medimos ao principio. Sen data de fin, mentres ti queiras.","Vigilamos, ajustamos y comparamos con lo que medimos al principio. Sin fecha de fin, mientras tú quieras."]]];
$("pasos").innerHTML = PS.map((p, i) => `<li>${i < 5 ? raias(i + 1, AZ, GR, "#fff") : `<svg viewBox="14 14 292 292" aria-hidden="true"><path fill="none" stroke="${GR}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round" d="M40 170 125 255 280 75"/></svg>`}<h3>${TT(p[0])}</h3><p>${TT(p[1])}</p></li>`).join("");
const NX = i => 70 + i * 166; $("fio-n").innerHTML = PS.map((_, i) => `<circle cx="${NX(i)}" cy="110" r="12"/>`).join("");
function fio(p) {
  const q = 1 - p, an = 330 + 640 * p; let d = "", x, y;
  for (let i = 0; i <= 420; i++) { const s = i / 420, e = Math.pow(Math.sin(Math.PI * s), .35) * q, a = s * Math.PI * 2; x = 20 + 90 * q + an * s + 78 * e * Math.sin(a * 11 + 1.6 * Math.sin(a * 2)); y = 110 + e * (74 + 20 * Math.sin(a * 3)) * Math.cos(a * 11 + Math.sin(a * 3)); d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
  $("fio-p").setAttribute("d", d); $("fio-t").setAttribute("transform", `translate(${x} ${y})`);
  PS.forEach((_, i) => { const on = p >= (i + .6) / 6; $("fio-n").children[i].classList.toggle("on", p > .97 || on && p > .8); $("pasos").children[i].classList.toggle("on", on); }); $("fio-r").value = p * 100;
}
let ft = false; const tf = $("fio-t");
tf.addEventListener("pointerdown", e => { ft = true; tf.setPointerCapture(e.pointerId); e.preventDefault(); });
tf.addEventListener("pointermove", e => { if (ft) fio(Math.max(0, Math.min(1, (punto($("fio"), e).x - 440) / 550))); });
["pointerup", "pointercancel"].forEach(n => tf.addEventListener(n, () => ft = false));
$("fio-r").addEventListener("input", e => fio(e.target.value / 100)); fio(0);

/* ---------- Reto da formación ---------- */
$("reto").addEventListener("submit", e => { e.preventDefault(); const m = [...e.target.querySelectorAll("input")].map(x => x.checked), ben = m[1] && m[3], mal = m[2];
  $("reto-res").innerHTML = ben && !mal ? T("Atopáchelas. Na L-38, 250 + 52,50 son 302,50 €, non 320,50 €. E a F-210 está repetida: págase unha soa vez.", "Las has encontrado. En la L-38, 250 + 52,50 son 302,50 €, no 320,50 €. Y la F-210 está repetida: se paga una sola vez.") : mal ? T("A T-14 está ben: 80 + 16,80 son 96,80 €. Mira outra vez.", "La T-14 está bien: 80 + 16,80 son 96,80 €. Mira otra vez.") : m[1] ? T("A L-38 está mal sumada. Falta outra: mira os números de factura.", "La L-38 está mal sumada. Falta otra: mira los números de factura.") : m[0] || m[3] ? T("Unha das F-210 sobra, está repetida. Falta outra: volve sumar.", "Una de las F-210 sobra, está repetida. Falta otra: vuelve a sumar.") : T("Hai dúas que non pasarías. Suma os totais e mira os números.", "Hay dos que no pasarías. Suma los totales y mira los números."); });
$("pedir-formacion").addEventListener("click", () => pide(() => t("formar o meu equipo en IA cun obradoiro de tres horas", "formar a mi equipo en IA con un taller de tres horas"), 1));

/* ---------- Dúbidas ---------- */
$("faq").innerHTML = [
[["Sodes novos. Por que me ía fiar?","Sois nuevos. ¿Por qué me iba a fiar?"],["Non te fíes de entrada: compróbao. Non che imos ensinar opinións inventadas nin prometer porcentaxes. Empezamos por unha tarefa pequena, medimos antes e despois, e ti decides se seguimos.","No te fíes de entrada: compruébalo. No te vamos a enseñar opiniones inventadas ni a prometer porcentajes. Empezamos por una tarea pequeña, medimos antes y después, y tú decides si seguimos."]],
[["Canto me vai custar?","¿Cuánto me va a costar?"],["Traballamos a 80 € a hora en automatización e a 75 € en webs, sen IVE. O primeiro paso, o diagnóstico dunha tarefa, son 320 €. <a href=\"#prezos\">Calcula o teu proxecto</a>. O prezo pechado dáse por escrito antes de empezar cada fase, e compárase co que che custa hoxe.","Trabajamos a 80 € la hora en automatización y a 75 € en webs, sin IVA. El primer paso, el diagnóstico de una tarea, son 320 €. <a href=\"#prezos\">Calcula tu proyecto</a>. El precio cerrado se da por escrito antes de empezar cada fase, y se compara con lo que te cuesta hoy."]],
[["O meu negocio é pequeno. Isto é para min?","Mi negocio es pequeño. ¿Esto es para mí?"],["Importa menos o tamaño ca as horas que se repiten. A partir dunhas 8 á semana encaixa un proxecto completo. Entre 2 e 8, un encargo pequeno, de 1.440 € no noso exemplo, ou a <a href=\"#formacion\">formación</a>. Con menos de 2, o máis probable é que non che compense, e dirémoscho.","Importa menos el tamaño que las horas que se repiten. A partir de unas 8 a la semana encaja un proyecto completo. Entre 2 y 8, un encargo pequeño, de 1.440 € en nuestro ejemplo, o la <a href=\"#formacion\">formación</a>. Con menos de 2, lo más probable es que no te compense, y te lo diremos."]],
[["Que pasa cos datos dos meus clientes?","¿Qué pasa con los datos de mis clientes?"],["Son teus. Usamos só os que fan falta, asinamos contigo un contrato de protección de datos e dicímosche que ferramentas os tratan. Se algo se pode facer sen datos persoais, faise sen eles.","Son tuyos. Usamos solo los que hacen falta, firmamos contigo un contrato de protección de datos y te decimos qué herramientas los tratan. Si algo se puede hacer sin datos personales, se hace sin ellos."]],
[["Teño que saber de intelixencia artificial?","¿Tengo que saber de inteligencia artificial?"],["Non. Tes que coñecer o teu negocio, que é o que nós non sabemos. Moitas veces abonda cunha automatización sinxela; a IA úsase cando achega algo, e unha persoa revisa o importante.","No. Tienes que conocer tu negocio, que es lo que nosotros no sabemos. Muchas veces basta con una automatización sencilla; la IA se usa cuando aporta algo, y una persona revisa lo importante."]],
[["E se deixa de funcionar?","¿Y si deja de funcionar?"],["Escríbesnos e tes unha primeira resposta en dous días laborables como moito. Se o fallo é noso, arranxámolo sen custo. O seguimento mensual non ten data de fin: <a href=\"#seguimento\">mira que inclúe</a>.","Nos escribes y tienes una primera respuesta en dos días laborables como máximo. Si el fallo es nuestro, lo arreglamos sin coste. El seguimiento mensual no tiene fecha de fin: <a href=\"#seguimento\">mira qué incluye</a>."]],
[["E se un día deixamos de traballar xuntos?","¿Y si un día dejamos de trabajar juntos?"],["O dominio, o aloxamento e as contas están ao teu nome desde o principio. O seguimento mensual déixalo cando queiras.","El dominio, el alojamiento y las cuentas están a tu nombre desde el principio. El seguimiento mensual lo dejas cuando quieras."]]
].map((r, i) => `<details${i ? "" : " open"}><summary>${TT(r[0])}</summary><p>${TT(r[1])}</p></details>`).join("");

/* ---------- Contacto ---------- */
function opcions() { $("neg").innerHTML = [...S.map(x => x.n), ["Outro", "Otro"]].map((n, i) => `<option value="${i}">${b(n, L())}</option>`).join(""); $("neg").value = st.neg; }
// Un texto automático gárdase como función para poder traducilo; "quero" distingue o que pide do que quere quitar de diante
function pide(x, q) { st.auto = x; st.quero = q; st.tar = $("tar").value = x(); mensaxe(); }
function mensaxe() {
  const l = L(), n = st.nom.trim(), g = S[st.neg] ? b(S[st.neg].n, l).toLowerCase() : "", a = st.tar.trim() || (S[st.neg] ? S[st.neg].t[l] : "…"), x = nf(st.min * st.n / 60, 1), fin = /[.!?…]$/.test(a) ? "" : ".", own = st.own && !st.auto && !st.quero;
  const m = l ? `Hola${n ? ", soy " + n : ""}.\n${g ? "Mi negocio: " + g + ".\n" : ""}${st.quero ? "Me interesa" : "Lo que me quitaría de encima:"} ${a}${fin}\n${own ? `Calculo que ${x === "1" ? "es una hora" : `son unas ${x} horas`} a la semana.\n` : ""}¿Lo vemos?` : `Ola${n ? ", son " + n : ""}.\n${g ? "O meu negocio: " + g + ".\n" : ""}${st.quero ? "Interésame" : "O que quitaría de diante:"} ${a}${fin}\n${own ? `Calculo que ${x === "1" ? "é unha hora" : `son unhas ${x} horas`} á semana.\n` : ""}Vémolo?`;
  $("msg").textContent = m; $("enviar").href = "mailto:urdalia71@gmail.com?subject=" + encodeURIComponent(st.quero ? t("Consulta desde a web", "Consulta desde la web") : t("Unha tarefa que quitaría de diante", "Una tarea que me quitaría de encima")) + "&body=" + encodeURIComponent(m.replace(/\n/g, "\r\n"));
}
$("f").addEventListener("input", e => { const i = e.target.id; st[i] = i === "neg" ? +e.target.value : e.target.value; if (i === "tar") { st.auto = null; if (!st.tar.trim()) st.quero = 0; } mensaxe(); });
$("f").addEventListener("submit", e => e.preventDefault());
$("copy").addEventListener("click", async () => { let ok = 1; try { await navigator.clipboard.writeText($("msg").textContent); } catch { ok = 0; getSelection().selectAllChildren($("msg")); } $("copy").innerHTML = ok ? T("Copiada", "Copiado") : T("Seleccionada: cópiaa ti", "Seleccionado: cópialo tú"); setTimeout(() => $("copy").innerHTML = T("Copiar a mensaxe", "Copiar el mensaje"), 2500); });

propio = () => { reels(); opcions(); if (pa) prezo(); if (st.auto) st.tar = $("tar").value = st.auto(); mensaxe(); };
caso(); calcula(); proxecto("tareas"); idioma(R.dataset.l);
})();
