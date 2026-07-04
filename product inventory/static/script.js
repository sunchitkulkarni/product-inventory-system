const tb=document.querySelector('#tbl tbody');
function addProduct(){
let id=pid.value,name=pname.value,cat=document.getElementById('cat').value,qty=document.getElementById('qty').value,price=document.getElementById('price').value,desc=document.getElementById('desc').value;
if(!id||!name){alert('Fill required fields');return;}
let r=tb.insertRow();
r.innerHTML=`<td><input type='radio' name='sel'></td><td>${id}</td><td>${name}</td><td>${cat}</td><td>${qty}</td><td>${price}</td><td>${desc}</td>`;
pid.value=pname.value=qty.value=price.value=desc.value='';
}
function deleteProduct(){let s=document.querySelector('input[name=sel]:checked');if(!s){alert('Select a product');return;}s.closest('tr').remove();}
function viewProducts(){alert(tb.rows.length? 'Products are displayed below.':'No products available.');}
