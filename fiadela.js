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
$("contalas").addEventListener("click", () => { const q = [...elix]; st.auto = () => t("Quitaría de diante: ", "Me quitaría de encima: ") + lista(OP.map((o, i) => b(o[q[i]], L())).map(s => s[0].toLowerCase() + s.slice(1))); st.tar = $("tar").value = st.auto(); vai(0); });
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
const st = { s: 0, min: 10, n: 60, eu: 18, pc: 60, nom: "", tel: "", prog: "", tar: "", neg: [], axu: [], hor: [], usa: [], can: [], auto: null };
$("tabs").innerHTML = S.map((s, i) => `<button type="button" data-i="${i}">${TT(s.n)}</button>`).join("");
$("ctl").innerHTML = C.map(c => `<label><span class="r"><span>${TT(c[4])}</span><output id="o-${c[0]}"></output></span><input type="range" id="${c[0]}" min="${c[1]}" max="${c[2]}" step="${c[3]}"></label>`).join("");
function caso() {
  const s = S[st.s];
  for (const x of $("tabs").children) x.setAttribute("aria-pressed", +x.dataset.i === st.s);
  $("case").innerHTML = `<div class="p"><p class="k">${T("O que nos podería contar", "Lo que nos podría contar")}</p><blockquote>«${TT(s.q)}»</blockquote><p>${TT(s.c)}</p><svg class="debuxo" viewBox="0 0 150 110" aria-hidden="true"><path pathLength="1" d="${s.d}"/></svg></div><div class="s"><div><p class="k">${T("Como o resolveriamos", "Cómo lo resolveríamos")}</p><p class="gr">${TT(s.f)}</p></div><div><p class="k">${T("O que segue na túa man", "Lo que sigue en tu mano")}</p><p>${TT(s.y)}</p></div><p class="ligs"><a class="btn claro" href="${s.u[0]}">${T(s.u[1], s.u[2])}</a><a class="lig" href="#calculadora">${T("Calcular o tempo que perdo", "Calcular el tiempo que pierdo")}</a></p></div>`; ligar();
}
$("tabs").addEventListener("click", e => { const x = e.target.closest("[data-i]"); if (!x) return; st.s = +x.dataset.i; [st.min, st.n] = S[st.s].v; elixe("neg", [st.s]); elixe("hor", []); if (st.auto) { st.auto = null; st.tar = $("tar").value = ""; } caso(); calcula(); mensaxe(); });

/* ---------- Calculadora ---------- */
const hs = x => nf(x) + (nf(x) === "1" ? " hora" : " horas");
function calcula() {
  for (const c of C) { $(c[0]).value = st[c[0]]; $("o-" + c[0]).textContent = c[5](st[c[0]]); }
  $("task").innerHTML = TT(S[st.s].t);
  const hw = st.min * st.n / 60, h = hw * 46, rh = h * st.pc / 100, m = h / 12, k = Math.round(m), cap = Math.min(k, 60);
  $("eur").textContent = nf(h * st.eu) + " €";
  $("hrs").innerHTML = T(`${hs(h)} de traballo, ${nf(m, 1) === "1" ? "unha" : "unhas " + nf(m, 1)} ao mes`, `${hs(h)} de trabajo, ${nf(m, 1) === "1" ? "una" : "unas " + nf(m, 1)} al mes`);
  $("tally").innerHTML = conta(cap, "#fff", SAL, AZ) + (k > 60 ? `<b style="align-self:center">+${k - 60}</b>` : "");
  const euros = rh * st.eu;
  $("ver").innerHTML = T(`Automatizando o ${st.pc} %, recuperarías <b>${nf(rh)} horas e ${nf(euros)} € ao ano</b> para dedicalos ao teu negocio.`, `Automatizando el ${st.pc} %, recuperarías <b>${nf(rh)} horas y ${nf(euros)} € al año</b> para dedicarlos a tu negocio.`);
  $("recupera").innerHTML = hw < 2 ? T('<b>Probablemente non che compensa encargalo.</b> Busca unha tarefa que se repita máis ou, se queredes facelo vós, mira a <a href="#formacion">formación</a>.', '<b>Probablemente no te compensa encargarlo.</b> Busca una tarea que se repita más o, si queréis hacerlo vosotros, mira la <a href="#formacion">formación</a>.')
    : hw < 8 ? T('Con menos de 8 horas á semana, o que mellor encaixa é un <a href="#servizo">encargo pequeno</a>.', 'Con menos de 8 horas a la semana, lo que mejor encaja es un <a href="#servizo">encargo pequeño</a>.')
    : T('Con estas horas encaixa <a href="#servizo">automatizar a tarefa completa</a>.', 'Con estas horas encaja <a href="#servizo">automatizar la tarea completa</a>.');
}
$("ctl").addEventListener("input", e => { st[e.target.id] = +e.target.value; const h = st.min * st.n / 60; elixe("hor", [h < 2 ? 0 : h < 8 ? 1 : 2]); calcula(); mensaxe(); });

/* ---------- Reels, carrusel ---------- */
const videos = [...D.querySelectorAll("video")];
videos.forEach(v => v.addEventListener("play", () => videos.forEach(o => o !== v && o.pause())));
const reels = () => D.querySelectorAll("[data-reel]").forEach(v => { const n = v.dataset.reel + (L() ? "-es" : "-gl"); if (v.dataset.n === n) return; v.dataset.n = n; v.poster = n + ".jpg"; v.src = n + ".mp4"; });
const cr = $("cremalleira"); let cx = null, cs = 0;
cr.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; cx = e.clientX; cs = cr.scrollLeft; cr.setPointerCapture(e.pointerId); cr.classList.add("colle"); });
cr.addEventListener("pointermove", e => { if (cx !== null) cr.scrollLeft = cs + cx - e.clientX; });
["pointerup", "pointercancel"].forEach(n => cr.addEventListener(n, () => { cx = null; cr.classList.remove("colle"); }));

/* ---------- Como é o servizo ---------- */
const DG = ["Diagnóstico"], LZ = ["Lanzamento", "Lanzamiento"], CP = ["Construción e proba", "Construcción y prueba"], SG = ["Seguimento mensual, sen data de fin", "Seguimiento mensual, sin fecha de fin"], LI = ["Licenzas de programas e viaxes", "Licencias de programas y viajes"];
const P = {
 tareas: { n: ["Automatizar unha tarefa", "Automatizar una tarea"], c: ["Por exemplo, cotexar os albarás dun almacén co pedido e coa factura.", "Por ejemplo, cotejar los albaranes de un almacén con el pedido y la factura."], f: [
  [DG, ["Unha páxina: se compensa, que tarefa e canto tempo aforraría.", "Una página: si compensa, qué tarea y cuánto tiempo ahorraría."]],
  [["Medición e deseño", "Medición y diseño"], ["A tarefa medida, o esquema do proceso e o contrato de datos asinado.", "La tarea medida, el esquema del proceso y el contrato de datos firmado."]],
  [CP, ["A comparación de tempo e erros, antes e despois.", "La comparación de tiempo y errores, antes y después."]],
  [LZ, ["A automatización en uso e unha guía de dúas páxinas.", "La automatización en uso y una guía de dos páginas."]]],
  i: [["Probas con casos teus", "Pruebas con casos tuyos"], ["Explicación a quen o vai usar", "Explicación a quien lo va a usar"], ["Contrato de protección de datos", "Contrato de protección de datos"], ["Arranxo dos fallos nosos", "Arreglo de los fallos nuestros"]], a: [SG, LI] },
 pequeno: { n: ["Un encargo pequeno", "Un encargo pequeño"], c: ["Unha parte dunha tarefa, cun programa que xa usas. Por exemplo, deixar escritos os recordatorios.", "Una parte de una tarea, con un programa que ya usas. Por ejemplo, dejar escritos los recordatorios."], f: [
  [DG, ["Unha páxina: se compensa, que parte e canto tempo aforraría.", "Una página: si compensa, qué parte y cuánto tiempo ahorraría."]],
  [["Deseño", "Diseño"], ["O esquema do que se fai e do que non, e o contrato de datos asinado.", "El esquema de lo que se hace y lo que no, y el contrato de datos firmado."]],
  [CP, ["A parte elixida, funcionando con casos teus.", "La parte elegida, funcionando con casos tuyos."]],
  [LZ, ["A automatización en uso e unha guía dunha páxina.", "La automatización en uso y una guía de una página."]]],
  i: [["Unha soa parte da tarefa, ben acoutada", "Una sola parte de la tarea, bien acotada"], ["Explicación a quen o vai usar", "Explicación a quien lo va a usar"], ["Contrato de protección de datos", "Contrato de protección de datos"], ["Arranxo dos fallos nosos", "Arreglo de los fallos nuestros"]], a: [SG, LI] },
 web: { n: ["Crear a túa web", "Crear tu web"], w: 6, c: ["Unha web de ata cinco páxinas e un formulario, pensada para o móbil.", "Una web de hasta cinco páginas y un formulario, pensada para el móvil."], f: [
  [DG, ["A lista pechada de páxinas e de datos que recolle.", "La lista cerrada de páginas y de datos que recoge."]],
  [["Deseño", "Diseño"], ["O deseño aprobado antes de construír.", "El diseño aprobado antes de construir."]],
  [CP, ["A web nun enderezo privado, coa seguridade revisada.", "La web en una dirección privada, con la seguridad revisada."]],
  [LZ, ["A web publicada e as claves nas túas mans.", "La web publicada y las claves en tus manos."]]],
  i: [["Ata cinco páxinas e un formulario", "Hasta cinco páginas y un formulario"], ["Versión para móbil", "Versión para móvil"], ["Revisión de seguridade e datos", "Revisión de seguridad y datos"], ["Dominio e contas ao teu nome", "Dominio y cuentas a tu nombre"]], a: [SG, ["Custo do dominio e do aloxamento", "Coste del dominio y del alojamiento"], ["Tenda, pagos ou reservas", "Tienda, pagos o reservas"]] } };
let pa;
const li = a => a.map(x => `<li>${TT(x)}</li>`).join("");
function proxecto(k) {
  pa = P[k]; $("p-caso").innerHTML = TT(pa.c); $("p-nome").innerHTML = TT(pa.n); $("p-inc").innerHTML = li(pa.i); $("p-ap").innerHTML = li(pa.a);
  $("p-fases").innerHTML = pa.f.map((f, i) => `<li>${raias(i + 1, AZ, GR, "#fff")}<div><strong>${TT(f[0])}</strong><p>${TT(f[1])}</p></div></li>`).join("");
}
D.querySelectorAll("[name=proxecto]").forEach(r => r.addEventListener("change", () => proxecto(r.value)));
$("p-pedir").addEventListener("click", () => { if (pa.w) engade(pa.w); vai(0); });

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
$("pedir-formacion").addEventListener("click", () => { engade(7); vai(0); });

/* ---------- Dúbidas ---------- */
$("faq").innerHTML = [
[["Sodes novos. Por que me ía fiar?","Sois nuevos. ¿Por qué me iba a fiar?"],["Non te fíes de entrada: compróbao. Non che imos ensinar opinións inventadas nin prometer porcentaxes. Empezamos por unha tarefa pequena, medimos antes e despois, e ti decides se seguimos.","No te fíes de entrada: compruébalo. No te vamos a enseñar opiniones inventadas ni a prometer porcentajes. Empezamos por una tarea pequeña, medimos antes y después, y tú decides si seguimos."]],
[["Canto me vai custar?","¿Cuánto me va a costar?"],["Depende da tarefa, e por iso non poñemos unha cifra aquí. Primeiro escoitámoste e dicímosche se ten sentido. Se o ten, recibes unha proposta por escrito, e ti decides antes de empezar cada fase.","Depende de la tarea, y por eso no ponemos una cifra aquí. Primero te escuchamos y te decimos si tiene sentido. Si lo tiene, recibes una propuesta por escrito, y tú decides antes de empezar cada fase."]],
[["O meu negocio é pequeno. Isto é para min?","Mi negocio es pequeño. ¿Esto es para mí?"],["Importa menos o tamaño ca as horas que se repiten. A partir dunhas 8 á semana encaixa automatizar a tarefa completa. Entre 2 e 8, un encargo pequeno ou a <a href=\"#formacion\">formación</a>. Con menos de 2, o máis probable é que non che compense, e dirémoscho.","Importa menos el tamaño que las horas que se repiten. A partir de unas 8 a la semana encaja automatizar la tarea completa. Entre 2 y 8, un encargo pequeño o la <a href=\"#formacion\">formación</a>. Con menos de 2, lo más probable es que no te compense, y te lo diremos."]],
[["Que pasa cos datos dos meus clientes?","¿Qué pasa con los datos de mis clientes?"],["Son teus. Usamos só os que fan falta, asinamos contigo un contrato de protección de datos e dicímosche que ferramentas os tratan. Se algo se pode facer sen datos persoais, faise sen eles.","Son tuyos. Usamos solo los que hacen falta, firmamos contigo un contrato de protección de datos y te decimos qué herramientas los tratan. Si algo se puede hacer sin datos personales, se hace sin ellos."]],
[["Teño que saber de intelixencia artificial?","¿Tengo que saber de inteligencia artificial?"],["Non. Tes que coñecer o teu negocio, que é o que nós non sabemos. Moitas veces abonda cunha automatización sinxela; a IA úsase cando achega algo, e unha persoa revisa o importante.","No. Tienes que conocer tu negocio, que es lo que nosotros no sabemos. Muchas veces basta con una automatización sencilla; la IA se usa cuando aporta algo, y una persona revisa lo importante."]],
[["E se deixa de funcionar?","¿Y si deja de funcionar?"],["Escríbesnos e tes unha primeira resposta en dous días laborables como moito. Se o fallo é noso, arranxámolo sen custo. O seguimento mensual non ten data de fin: <a href=\"#seguimento\">mira que inclúe</a>.","Nos escribes y tienes una primera respuesta en dos días laborables como máximo. Si el fallo es nuestro, lo arreglamos sin coste. El seguimiento mensual no tiene fecha de fin: <a href=\"#seguimento\">mira qué incluye</a>."]],
[["E se un día deixamos de traballar xuntos?","¿Y si un día dejamos de trabajar juntos?"],["O dominio, o aloxamento e as contas están ao teu nome desde o principio. O seguimento mensual déixalo cando queiras.","El dominio, el alojamiento y las cuentas están a tu nombre desde el principio. El seguimiento mensual lo dejas cuando quieras."]]
].map((r, i) => `<details${i ? "" : " open"}><summary>${TT(r[0])}</summary><p>${TT(r[1])}</p></details>`).join("");

/* ---------- Cuestionario: cada resposta debuxa unha raia do logo ---------- */
const Q = {
 neg: [...S.map(x => x.n), ["Outro", "Otro"]],
 axu: [["Pasar facturas"], ["Cotexar albarás", "Cotejar albaranes"], ["Responder aos clientes", "Responder a los clientes"], ["Atender WhatsApp e chamadas", "Atender WhatsApp y llamadas"], ["Dar citas ou reservas", "Dar citas o reservas"], ["Facer e seguir orzamentos", "Hacer y seguir presupuestos"], ["Crear ou mellorar a miña web", "Crear o mejorar mi web"], ["Formar o meu equipo en IA", "Formar a mi equipo en IA"], ["Outra cousa", "Otra cosa"]],
 hor: [["Menos de 2 horas"], ["Entre 2 e 8 horas", "Entre 2 y 8 horas"], ["8 horas ou máis", "8 horas o más"], ["Non o sei", "No lo sé"]],
 usa: [["Papel"], ["Excel"], ["Un programa de facturación ou xestión", "Un programa de facturación o gestión"], ["Unha axenda ou calendario", "Una agenda o calendario"], ["WhatsApp"], ["Correo"]],
 can: [["Pola mañá", "Por la mañana"], ["Pola tarde", "Por la tarde"], ["Dáme igual", "Me da igual"]] };
const fs = [...$("f").querySelectorAll("fieldset")]; let pq = 0, fin = 0;
for (const k in Q) $("q-" + k).innerHTML = Q[k].map((o, i) => `<label><input type="${k === "axu" || k === "usa" ? "checkbox" : "radio"}" name="${k}" value="${i}"><span>${TT(o)}</span></label>`).join("");
function elixe(k, v) { st[k] = v; D.getElementsByName(k).forEach(x => x.checked = v.includes(+x.value)); }
function engade(i) { if (!st.axu.includes(i)) elixe("axu", [...st.axu, i]); }
function lista(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + t(" e ", " y ") + a[a.length - 1]; }
function vai(i, foco) {
  pq = i; if (i === 4) fin = 1; fs.forEach((x, k) => x.hidden = k !== i);
  $("q-raias").innerHTML = raias(4, "#12336f2e") + raias(i + 1, AZ, GR, "#fff"); $("q-conta").innerHTML = T(`Pregunta ${i + 1} de 5`);
  $("q-atras").hidden = !i; $("q-segue").hidden = i === 4; $("q-envio").hidden = !fin; $("q-agarda").hidden = !!fin; $("q-erro").innerHTML = "";
  if (foco) fs[i].querySelector("legend").focus({ preventScroll: true }); mensaxe();
}
function mensaxe() {
  const min = (k, i) => { const s = b(Q[k][i], L()); return /^(Excel|WhatsApp)/.test(s) ? s : s[0].toLowerCase() + s.slice(1); }, pt = s => /[.!?…]$/.test(s) ? s : s + ".", v = k => st[k].trim(), m = [];
  m.push(t("Ola", "Hola") + (v("nom") ? t(", son ", ", soy ") + v("nom") : "") + ".");
  if (st.neg.length && st.neg[0] < S.length) m.push(t("O meu negocio: ", "Mi negocio: ") + min("neg", st.neg[0]) + ".");
  const ax = [...st.axu].sort((a, c) => a - c).map(i => min("axu", i)); if (ax.length) m.push(t("Quero axuda con isto: ", "Quiero ayuda con esto: ") + lista(ax) + ".");
  if (v("tar")) m.push(pt(v("tar")));
  if (st.hor.length) m.push(st.hor[0] === 3 ? t("Non sei canto tempo nos leva.", "No sé cuánto tiempo nos lleva.") : t("Lévanos ", "Nos lleva ") + min("hor", st.hor[0]) + t(" á semana.", " a la semana."));
  if (st.usa.length) m.push(t("Agora usamos ", "Ahora usamos ") + lista([...st.usa].sort((a, c) => a - c).map(i => min("usa", i))) + ".");
  if (v("prog")) m.push(t("Programa: ", "Programa: ") + pt(v("prog")));
  if (v("tel")) m.push(t("Podedes chamarme ao ", "Podéis llamarme al ") + v("tel") + (st.can.length && st.can[0] < 2 ? t(", mellor ", ", mejor ") + min("can", st.can[0]) : "") + ".");
  m.push(t("Falamos?", "¿Hablamos?"));
  const x = m.join("\n"), su = encodeURIComponent(t("Cuestionario da web", "Cuestionario de la web") + (v("nom") ? ": " + v("nom") : "")), co = encodeURIComponent(x.replace(/\n/g, "\r\n"));
  $("msg").textContent = x; $("enviar").href = `mailto:urdalia71@gmail.com?subject=${su}&body=${co}`; $("gmail").href = `https://mail.google.com/mail/?view=cm&fs=1&to=urdalia71@gmail.com&su=${su}&body=${co}`;
}
$("f").addEventListener("input", e => { const { id, name } = e.target; if (Q[name]) st[name] = [...D.getElementsByName(name)].filter(x => x.checked).map(x => +x.value); else { st[id] = e.target.value; if (id === "tar") st.auto = null; } $("q-erro").innerHTML = ""; mensaxe(); });
$("f").addEventListener("submit", e => { e.preventDefault(); if (pq === 4) return;
  const falta = pq === 0 && !st.neg.length ? T("Escolle unha opción para seguir.", "Elige una opción para seguir.") : pq === 1 && !st.axu.length && !st.tar.trim() ? T("Marca polo menos unha ou cóntao coas túas palabras.", "Marca al menos una o cuéntalo con tus palabras.") : "";
  if (falta) $("q-erro").innerHTML = falta; else vai(pq + 1, 1); });
$("q-atras").addEventListener("click", () => vai(pq - 1, 1));
$("copy").addEventListener("click", async () => { let ok = 1; try { await navigator.clipboard.writeText($("msg").textContent); } catch { ok = 0; getSelection().selectAllChildren($("msg")); } $("copy").innerHTML = ok ? T("Copiada", "Copiado") : T("Seleccionada: cópiaa ti", "Seleccionado: cópialo tú"); setTimeout(() => $("copy").innerHTML = T("Copiar a mensaxe", "Copiar el mensaje"), 2500); });

propio = () => { reels(); if (st.auto) st.tar = $("tar").value = st.auto(); mensaxe(); };
caso(); calcula(); proxecto("tareas"); vai(0); idioma(R.dataset.l);
})();
