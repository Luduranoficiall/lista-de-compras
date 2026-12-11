var CONFIG={"global": "ListaComprasCore", "chave": "luduran.lista-de-compras.v1", "slug": "lista-de-compras", "filtroCampo": "categoria", "filtroLivre": false, "tituloCampo": "item", "campos": [{"nome": "item", "rotulo": "Item", "tipo": "text"}, {"nome": "categoria", "rotulo": "Categoria", "tipo": "select"}, {"nome": "quantidade", "rotulo": "Quantidade", "tipo": "number"}, {"nome": "unidade", "rotulo": "Unidade anotada por você", "tipo": "text"}, {"nome": "preco", "rotulo": "Preço por unidade digitado por você, se quiser", "tipo": "number"}, {"nome": "nota", "rotulo": "Nota sua", "tipo": "text"}, {"nome": "comprado", "rotulo": "Já comprei ou já peguei", "tipo": "checkbox"}]};

(function(){
"use strict";
var C=window[CONFIG.global], CHAVE=CONFIG.chave, estado={registros:[]};
try{var lido=JSON.parse(localStorage.getItem(CHAVE)||"null");if(lido&&Array.isArray(lido.registros))estado=lido;}catch(e){}
function $(s){return document.querySelector(s);}
function salvar(){try{localStorage.setItem(CHAVE,JSON.stringify(estado));}catch(e){alert("Eu não consegui salvar neste navegador. Baixe o CSV e libere espaço.");}}
function novoId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,9);}
function hoje(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function mostrar(campo,v){
 if(v==null||v===""||(Array.isArray(v)&&!v.length))return "";
 if(campo.tipo==="checkbox")return v?"Sim":"";
 if(campo.tipo==="date"){var p=String(v).split("-");return p.length===3?p[2]+"/"+p[1]+"/"+p[0]:v;}
 if(Array.isArray(v))return v.join("\n");
 return String(v);
}
function render(){
 $("#resumo").innerHTML=C.resumo(estado.registros).map(function(x){return '<div class="numero"><strong>'+C.escapeHtml(x[1])+"</strong>"+C.escapeHtml(x[0])+"</div>";}).join("");
 var painel=C.painelExtra(estado.registros);
 $("#painel").innerHTML="<h2>"+C.escapeHtml(painel.titulo)+"</h2><ul>"+painel.linhas.map(function(l){return "<li>"+C.escapeHtml(l)+"</li>";}).join("")+"</ul>";
 var filtro=$("#filtro");
 if(CONFIG.filtroLivre){
  var atual=filtro.value, valores=[];
  estado.registros.forEach(function(r){var v=String(r[CONFIG.filtroCampo]||"");if(v&&valores.indexOf(v)<0)valores.push(v);});
  filtro.innerHTML='<option value="">Todos</option>'+valores.sort().map(function(v){return '<option value="'+C.escapeHtml(v)+'">'+C.escapeHtml(v)+"</option>";}).join("");
  filtro.value=valores.indexOf(atual)>=0?atual:"";
 }
 var lista=estado.registros.slice();
 if(C.emOrdem)lista=C.emOrdem(lista);
 if(filtro.value)lista=lista.filter(function(r){return String(r[CONFIG.filtroCampo]||"")===filtro.value;});
 $("#lista").innerHTML=lista.length?lista.map(function(r){
  var detalhes=CONFIG.campos.filter(function(c){return c.nome!==CONFIG.tituloCampo;}).map(function(c){var v=mostrar(c,r[c.nome]);return v?"<p><strong>"+C.escapeHtml(c.rotulo)+":</strong> "+C.escapeHtml(v)+"</p>":"";}).join("");
  return '<article class="cartao"><h3>'+C.escapeHtml(r[CONFIG.tituloCampo])+"</h3>"+detalhes+'<div class="acoes"><button type="button" data-editar="'+C.escapeHtml(r.id)+'">Editar</button><button type="button" class="secundario" data-apagar="'+C.escapeHtml(r.id)+'">Apagar</button></div></article>';
 }).join(""):"<p>Nenhum registro neste filtro ainda.</p>";
}
function limpar(){var f=$("#formulario");f.reset();f.id.value="";CONFIG.campos.forEach(function(c){if(c.tipo==="date")f[c.nome].value=hoje();});$("#erro").textContent="";}
$("#formulario").addEventListener("submit",function(ev){
 ev.preventDefault();var f=ev.target,bruto={id:f.id.value||novoId()};
 CONFIG.campos.forEach(function(c){bruto[c.nome]=c.tipo==="checkbox"?f[c.nome].checked:f[c.nome].value;});
 var erros=C.validar(bruto);$("#erro").textContent=erros.join("\n");if(erros.length)return;
 var registro=C.normalizar(bruto),i=estado.registros.findIndex(function(r){return r.id===registro.id;});
 if(i>=0)estado.registros[i]=registro;else estado.registros.push(registro);
 salvar();limpar();render();
});
$("#cancelar").addEventListener("click",limpar);
document.addEventListener("click",function(ev){
 var editar=ev.target.closest("[data-editar]"),apagar=ev.target.closest("[data-apagar]");
 if(editar){var r=estado.registros.find(function(x){return x.id===editar.dataset.editar;});if(!r)return;var f=$("#formulario");f.id.value=r.id;
  CONFIG.campos.forEach(function(c){var v=r[c.nome];if(c.tipo==="checkbox")f[c.nome].checked=!!v;else f[c.nome].value=Array.isArray(v)?v.join("\n"):(v==null?"":v);});
  f.scrollIntoView({behavior:"smooth"});f[CONFIG.tituloCampo].focus();}
 if(apagar&&confirm("Apagar este registro deste aparelho?")){estado.registros=estado.registros.filter(function(r){return r.id!==apagar.dataset.apagar;});salvar();render();}
});
$("#filtro").addEventListener("change",render);
$("#csv").addEventListener("click",function(){var blob=new Blob([C.gerarCSV(estado.registros)],{type:"text/csv;charset=utf-8"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=CONFIG.slug+".csv";a.click();setTimeout(function(){URL.revokeObjectURL(a.href);},1000);});
$("#imprimir").addEventListener("click",function(){window.print();});
$("#apagar-tudo").addEventListener("click",function(){if(confirm("Apagar todos os registros deste aparelho? Esta ação não tem volta.")){estado={registros:[]};localStorage.removeItem(CHAVE);limpar();render();}});
limpar();render();
})();
