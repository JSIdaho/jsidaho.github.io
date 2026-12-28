'use strict';
const missions=[
  {
    "title": "Choose the product",
    "skill": "Strings and variables",
    "brief": "Store the product name as text.",
    "code": [
      "product = ___"
    ],
    "options": [
      "Chestnut Cake",
      "'Chestnut Cake'",
      "800"
    ],
    "correct": 1,
    "fill": "'Chestnut Cake'",
    "reason": "A string literal must be enclosed in quotation marks.",
    "preview": "Product selected"
  },
  {
    "title": "Update quantity",
    "skill": "Variables and assignment",
    "brief": "The customer adds one more cake. Update the quantity from 2 to 3.",
    "code": [
      "quantity = 2",
      "quantity = ___"
    ],
    "options": [
      "quantity == 1",
      "quantity + 1",
      "quantity - 1"
    ],
    "correct": 1,
    "fill": "quantity + 1",
    "reason": "Adding 1 to the existing quantity and assigning the result changes it to 3.",
    "preview": "Quantity updated"
  },
  {
    "title": "Create the shopping cart",
    "skill": "Lists and dictionaries",
    "brief": "Create a cart and retrieve the first product from the list.",
    "code": [
      "cart = [",
      "    {'name': product, 'qty': quantity, 'price': 800}",
      "]",
      "first_item = ___"
    ],
    "options": [
      "cart[1]",
      "cart['name']",
      "cart[0]"
    ],
    "correct": 2,
    "fill": "cart[0]",
    "reason": "Python lists are zero-indexed. cart[0] retrieves the first dictionary.",
    "preview": "Cart created"
  },
  {
    "title": "Calculate the subtotal",
    "skill": "Loops and arithmetic",
    "brief": "Calculate the cost of every item in the cart. Each cake costs ¥800.",
    "code": [
      "subtotal = 0",
      "for item in cart:",
      "    subtotal += ___"
    ],
    "options": [
      "item['price'] * item['qty']",
      "item['price'] + item['qty']",
      "item['price'] - item['qty']"
    ],
    "correct": 0,
    "fill": "item['price'] * item['qty']",
    "reason": "Multiply the unit price by quantity and accumulate the amount. The subtotal is ¥2,400.",
    "preview": "Subtotal calculated"
  },
  {
    "title": "Apply a discount",
    "skill": "Conditional statements",
    "brief": "Orders of ¥2,000 or more receive a ¥200 discount.",
    "code": [
      "discount = 0",
      "if ___:",
      "    discount = 200"
    ],
    "options": [
      "subtotal < 2000",
      "subtotal == 2000",
      "subtotal >= 2000"
    ],
    "correct": 2,
    "fill": "subtotal >= 2000",
    "reason": ">= includes both the threshold and higher amounts, so the discount applies.",
    "preview": "Discount applied"
  },
  {
    "title": "Create a shipping function",
    "skill": "Functions and return values",
    "brief": "Shipping is free for discounted orders of ¥2,000 or more; otherwise it costs ¥300.",
    "code": [
      "def shipping_fee(amount):",
      "    if amount >= 2000:",
      "        return 0",
      "    ___ 300"
    ],
    "options": [
      "print",
      "return",
      "yield"
    ],
    "correct": 1,
    "fill": "return",
    "reason": "return sends the calculated amount to the caller. yield creates a generator, not a price.",
    "preview": "Shipping rule ready"
  },
  {
    "title": "Calculate the final total",
    "skill": "Function calls",
    "brief": "Apply the discount, then calculate shipping on the discounted amount.",
    "code": [
      "discounted = subtotal - discount",
      "shipping = ___",
      "total = discounted + shipping"
    ],
    "options": [
      "shipping_fee(discounted)",
      "shipping_fee",
      "shipping_fee('discounted')"
    ],
    "correct": 0,
    "fill": "shipping_fee(discounted)",
    "reason": "Call the function with the numeric discounted amount. Shipping is ¥0 and total is ¥2,200.",
    "preview": "Total calculated"
  },
  {
    "title": "Validate the quantity",
    "skill": "Boolean logic",
    "brief": "Accept only a positive integer quantity. A Boolean value must not count as a quantity.",
    "code": [
      "valid = ___"
    ],
    "options": [
      "type(quantity) is int or quantity > 0",
      "quantity >= 0",
      "type(quantity) is int and quantity > 0"
    ],
    "correct": 2,
    "fill": "type(quantity) is int and quantity > 0",
    "reason": "Both conditions must be true: the quantity must be an integer (not a Boolean) and greater than zero.",
    "preview": "Quantity validated"
  },
  {
    "title": "Set the checkout status",
    "skill": "Conditional expressions",
    "brief": "Set the status to Ready to order only when validation succeeds.",
    "code": [
      "status = ___ if valid else 'Check quantity'"
    ],
    "options": [
      "'Ready to order'",
      "False",
      "'Check quantity'"
    ],
    "correct": 0,
    "fill": "'Ready to order'",
    "reason": "A Python conditional expression returns the first expression if its condition is true.",
    "preview": "Checkout ready"
  },
  {
    "title": "Display the order summary",
    "skill": "Formatted strings and output",
    "brief": "Print the product, quantity and total as a readable summary.",
    "code": [
      "print(___)"
    ],
    "options": [
      "'product × quantity — total'",
      "f'{product} × {quantity} — ¥{total}'",
      "product + quantity + total"
    ],
    "correct": 1,
    "fill": "f'{product} × {quantity} — ¥{total}'",
    "reason": "An f-string interpolates variable values inside braces. The final receipt reads Chestnut Cake × 3 — ¥2200.",
    "preview": "Project completed"
  }
];
const $=id=>document.getElementById(id);let current=0,answers=missions.map(()=>({selected:null,submitted:false}));
const completed=()=>answers.filter(r=>r.submitted).length;
const score=()=>answers.reduce((n,r,i)=>n+Number(r.submitted&&r.selected===missions[i].correct),0);
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function status(){ $('mission-count').textContent='Stage '+(current+1)+' of '+missions.length;$('progress-label').textContent=completed()+' / '+missions.length+' submitted';$('progress').max=missions.length;$('progress').value=completed();}
function makePreview(n){const body=$('preview-body');body.replaceChildren();$('preview-status').textContent=n?missions[n-1].preview:'Not started';const row=(label,value)=>{const r=node('div',undefined,'preview-row');r.append(node('span',label),node('strong',value));body.append(r);};if(n===0){body.append(node('p','The order application is being built.'));return;}row('Product','Chestnut Cake');if(n>=2)row('Quantity','3');if(n>=3)row('Unit price','¥800');if(n>=4)row('Subtotal','¥2,400');if(n>=5)row('Discount','−¥200');if(n>=6)row('Shipping rule','Free from ¥2,000');if(n>=7){row('Shipping','¥0');row('Total','¥2,200');}if(n>=8)row('Quantity check','Valid');if(n>=9)body.append(node('div','Ready to order','checkout-preview'));if(n>=10)row('Receipt','Chestnut Cake × 3 — ¥2,200');}
function render(){const m=missions[current],r=answers[current];$('game').hidden=false;$('results').hidden=true;status();$('language').textContent='Python · '+m.skill;$('mission-title').textContent=m.title;$('mission-brief').textContent=m.brief;$('stage').textContent=r.submitted?'Submitted':'In progress';$('map').replaceChildren(...missions.map((item,i)=>{const x=node('span',undefined,(answers[i].submitted?'done ':'')+(i===current?'active':''));x.setAttribute('aria-label','Stage '+(i+1)+(answers[i].submitted?' submitted':''));x.title=item.title;return x;}));$('code-lines').replaceChildren();let lineNumber=0;for(let k=0;k<=current;k++){const item=missions[k];item.code.forEach(line=>{lineNumber++;const isBlank=k===current&&line.includes('___');const display=k<current?line.replace('___',item.fill):line.replace('___',r.selected===null?'___':item.options[r.selected]);const b=node('div',undefined,'line '+(k===current?'current':'past')+(isBlank?' blank':''));b.append(node('span',String(lineNumber),'number'),node('span',display));$('code-lines').append(b);});}const currentLine=$('code-lines').querySelector('.line.blank');if(currentLine)$('code-lines').scrollTop=Math.max(0,currentLine.offsetTop-80);$('patches').replaceChildren();m.options.forEach((opt,i)=>{const b=node('button',opt,'patch');b.type='button';b.setAttribute('aria-pressed',String(r.selected===i));b.disabled=r.submitted;b.addEventListener('click',()=>{r.selected=i;render();$('patches').children[i].focus();});$('patches').append(b);});$('submit').disabled=r.submitted||r.selected===null;$('back').disabled=current===0;$('next').disabled=!r.submitted;$('next').textContent=current===missions.length-1?'View results':'Next';$('feedback').hidden=!r.submitted;$('feedback').textContent=r.submitted?'Answer recorded. Continue to the next stage.':'';makePreview(current+Number(r.submitted));}
function results(){ $('game').hidden=true;$('results').hidden=false;$('mission-count').textContent='Project complete';$('result-score').textContent=(score()>=8?'PASS':'FAIL')+' — '+score()+' / '+missions.length+' points ('+(score()*10)+'%)';$('result-score').className=score()>=8?'result-pass':'result-fail';$('result-list').replaceChildren(...missions.map((m,i)=>{const r=answers[i],ok=r.selected===m.correct,li=node('li',undefined,'result-answer');li.append(node('strong',(i+1)+'. '+m.skill+' — '+(ok?'Correct':'Incorrect')),node('code','Your answer: '+m.options[r.selected]),node('code','Correct answer: '+m.fill),node('p',m.reason));return li;}));$('next').disabled=true;$('back').disabled=false;}
$('submit').addEventListener('click',()=>{const r=answers[current];if(r.submitted||r.selected===null)return;r.submitted=true;render();$('next').focus();});$('next').addEventListener('click',()=>{if(!answers[current].submitted)return;if(current===missions.length-1){results();return;}current++;render();});$('back').addEventListener('click',()=>{if(!$('results').hidden){render();return;}if(current>0){current--;render();}});$('restart').addEventListener('click',()=>{current=0;answers=missions.map(()=>({selected:null,submitted:false}));render();});render();