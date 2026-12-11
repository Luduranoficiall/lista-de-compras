"use strict";
const assert=require("assert");const C=require("../assets/core.js");let n=0;
function t(nome,fn){fn();n++;console.log("ok "+n+": "+nome);}
t("escape de HTML",()=>assert.strictEqual(C.escapeHtml('<img src=x onerror="a">'),"&lt;img src=x onerror=&quot;a&quot;&gt;"));
t("data real",()=>{assert.strictEqual(C.dataValida("2026-02-29"),false);assert.strictEqual(C.dataValida("2026-12-10"),true);});

t("item válido sem preço",()=>assert.deepStrictEqual(C.validar({item:"Arroz",categoria:"Mercado",quantidade:2,preco:""}),[]));
t("quantidade positiva",()=>assert.ok(C.validar({item:"Arroz",categoria:"Mercado",quantidade:0}).length));
t("preço negativo falha",()=>assert.ok(C.validar({item:"Arroz",categoria:"Mercado",quantidade:1,preco:-1}).length));
t("preço vazio vira nulo",()=>assert.strictEqual(C.normalizar({item:"Arroz",quantidade:1,preco:""}).preco,null));
t("número brasileiro",()=>assert.strictEqual(C.numero("1.234,56"),1234.56));
t("subtotal",()=>assert.strictEqual(C.subtotal({quantidade:3,preco:4.5}),13.5));
t("estimativa ignora item sem preço e avisa",()=>assert.deepStrictEqual(C.estimativa([{quantidade:2,preco:10},{quantidade:1,preco:null}]),{total:20,comPreco:1,semPreco:1}));
t("painel por categoria",()=>assert.ok(C.painelExtra([{categoria:"Mercado",quantidade:1,preco:5}]).linhas[0].includes("Mercado")));
t("resumo conta marcados",()=>assert.strictEqual(C.resumo([{comprado:true,quantidade:1,preco:null}])[1][1],1));

t("CSV seguro contra fórmula",()=>{const r=C.normalizar({});r.item="=2+2";const csv=C.gerarCSV([r]);assert.ok(csv.startsWith("\ufeff"));assert.ok(csv.includes("'=2+2"));});
t("CSV vazio tem cabeçalho",()=>assert.ok(C.gerarCSV([]).length>10));
t("preço igual na página, no README e na arquitetura",()=>{const fs=require("fs"),path=require("path");for(const f of ["../index.html","../README.md","../docs/arquitetura.md"]){const x=fs.readFileSync(path.join(__dirname,f),"utf8");assert.ok(x.includes("a partir de R$ 29,90"),f);assert.ok(x.includes("from US$ 6"),f);assert.ok(x.includes("desde 5 €"),f);assert.ok(!x.includes("R$ 47"),f);}});
console.log(n+"/"+n+" testes passaram.");
