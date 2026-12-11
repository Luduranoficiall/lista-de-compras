(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.ListaComprasCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function texto(v){return String(v==null?"":v).trim();}
function numero(v){var s=String(v==null?"":v).trim();if(s.indexOf(",")>=0)s=s.replace(/\./g,"").replace(",",".");var n=Number(s);return Number.isFinite(n)?n:NaN;}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){s=texto(s);if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;var p=s.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function csvGenerico(registros,colunas){var linhas=[colunas.map(function(c){return c[0];})];(registros||[]).forEach(function(r){linhas.push(colunas.map(function(c){var v=typeof c[1]==="function"?c[1](r):r[c[1]];return typeof v==="boolean"?(v?"Sim":"Não"):v;}));});return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");}
function dinheiro(v){return (Number(v)||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});}
function contarPor(registros,campo){var m={};(registros||[]).forEach(function(r){var k=texto(r[campo])||"Sem classificação";m[k]=(m[k]||0)+1;});return m;}

function validar(r){var e=[];r=r||{};if(!texto(r.item))e.push("Informe o item.");if(!texto(r.categoria))e.push("Escolha a categoria.");var q=numero(r.quantidade);if(!Number.isFinite(q)||q<=0||q>10000)e.push("A quantidade deve ser maior que zero.");if(r.preco!==""&&r.preco!=null){var p=numero(r.preco);if(!Number.isFinite(p)||p<0)e.push("O preço digitado não pode ser negativo.");}return e;}
function normalizar(r){return {id:texto(r.id),item:texto(r.item),categoria:texto(r.categoria),quantidade:numero(r.quantidade),unidade:texto(r.unidade),preco:r.preco===""||r.preco==null?null:numero(r.preco),nota:texto(r.nota),comprado:!!r.comprado};}
function subtotal(r){return r.preco==null?null:Math.round((numero(r.quantidade)||0)*r.preco*100)/100;}
function estimativa(rs){var comPreco=(rs||[]).filter(function(r){return r.preco!=null;});return {total:Math.round(comPreco.reduce(function(s,r){return s+(subtotal(r)||0);},0)*100)/100,comPreco:comPreco.length,semPreco:(rs||[]).length-comPreco.length};}
function resumo(rs){rs=rs||[];var e=estimativa(rs);return [["Itens na lista",rs.length],["Itens já marcados",rs.filter(function(r){return r.comprado;}).length],["Estimativa só dos preços digitados",dinheiro(e.total)],["Itens sem preço digitado",e.semPreco]];}
function painelExtra(rs){var m=contarPor(rs,"categoria"),k=Object.keys(m).sort();return {titulo:"Itens por categoria",linhas:k.length?k.map(function(c){var daCategoria=rs.filter(function(r){return r.categoria===c;});return c+": "+m[c]+" itens, estimativa digitada de "+dinheiro(estimativa(daCategoria).total)+".";}):["Nenhum item anotado ainda."]};}
function gerarCSV(rs){return csvGenerico(rs,[["Item","item"],["Categoria","categoria"],["Quantidade","quantidade"],["Unidade","unidade"],["Preço digitado por unidade",function(r){return r.preco==null?"":r.preco;}],["Subtotal dos preços digitados",function(r){var s=subtotal(r);return s==null?"":s;}],["Nota","nota"],["Comprado","comprado"]]);}
return {escapeHtml:escapeHtml,numero:numero,dataValida:dataValida,validar:validar,normalizar:normalizar,subtotal:subtotal,estimativa:estimativa,resumo:resumo,painelExtra:painelExtra,gerarCSV:gerarCSV};
});
