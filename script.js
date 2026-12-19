const MONTHS = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const COLORS = {plum:"#68465e",moss:"#53634e",rust:"#98563f",ocean:"#38586b",sand:"#9a7956",rose:"#94636b",night:"#343e57"};
const seed = [
["La casa de las mareas","Inés Valverde",4.8,0,"plum"],["El mapa de las luciérnagas","Tomás Arce",4.2,0,"moss"],["Donde termina el invierno","Clara Montalvo",4.6,1,"ocean"],["Los jardines invisibles","Lucía Ferrer",4.9,1,"moss"],["Una teoría de la niebla","Mateo Solís",3.8,2,"night"],["El idioma de las cosas","Elena Ríos",4.5,2,"rose"],["La última constelación","Gabriel Neri",4.7,3,"ocean"],["Cartas desde el faro","Inés Valverde",4.1,3,"sand"],["El rumor de las raíces","Sofía Luján",4.4,4,"moss"],["La geometría del agua","Nicolás Vega",3.9,4,"ocean"],["Pequeñas órbitas","Clara Montalvo",4.8,5,"plum"],["El archivo de la lluvia","Valeria Cruz",4.3,5,"night"],["Antes de que amanezca","Tomás Arce",4.6,6,"rust"],["La memoria del musgo","Elena Ríos",4.9,7,"moss"],["Un lugar en el tiempo","Gabriel Neri",4.0,8,"sand"],["El eco de las montañas","Sofía Luján",4.7,9,"rust"],["La biblioteca de sal","Lucía Ferrer",4.5,9,"ocean"],["Todo lo que florece","Valeria Cruz",4.2,10,"rose"],["El silencio de las estrellas","Mateo Solís",4.8,10,"night"],["La vida secreta del viento","Nicolás Vega",4.4,11,"plum"]
].map((b,i)=>({id:`seed-${i}`,title:b[0],author:b[1],rating:b[2],month:b[3],year:2025,color:b[4],note:""}));
let books = loadBooks();
const $ = id => document.getElementById(id);
function loadBooks(){try{const saved=localStorage.getItem("miBibliotecaBooks");return saved?JSON.parse(saved):seed.map(x=>({...x}));}catch{return seed.map(x=>({...x}));}}
function save(){localStorage.setItem("miBibliotecaBooks",JSON.stringify(books));}
function stars(r){const n=Math.max(0,Math.min(5,Math.round(r)));return "★".repeat(n)+"☆".repeat(5-n);}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderShelf(){
  const years=[...new Set(books.map(b=>Number(b.year)))].filter(Number.isFinite).sort((a,b)=>a-b);
  const yearSelect=$("libraryYear");
  const selected=yearSelect.value;
  yearSelect.innerHTML=years.map(y=>`<option value="${y}">${y}</option>`).join("");
  if(years.length){
    yearSelect.value=years.includes(Number(selected))?selected:String(years[years.length-1]);
  }
  const activeYear=Number(yearSelect.value);
  const visibleBooks=books.filter(b=>Number(b.year)===activeYear);
  $("bookCount").textContent=`${visibleBooks.length} ${visibleBooks.length===1?"libro":"libros"}`;
  $("yearLabel").textContent=years.length?`Lecturas de ${activeYear}`:"Tu colección";
  const timeline=$("timeline"), shelf=$("bookshelf");
  timeline.innerHTML="";shelf.innerHTML="";
  MONTHS.forEach((month,index)=>{
    const monthBooks=visibleBooks.filter(b=>Number(b.month)===index)
      .slice().sort((a,b)=>a.title.localeCompare(b.title,"es"));
    const monthWidth=Math.max(95,monthBooks.length*77+16);
    const marker=document.createElement("span");
    marker.className="timeline-month";
    marker.textContent=month.toUpperCase();
    marker.style.setProperty("--month-width",`${monthWidth}px`);
    timeline.appendChild(marker);

    const group=document.createElement("div");
    group.className=`books-month${monthBooks.length?"":" is-empty"}`;
    group.style.setProperty("--month-width",`${monthWidth}px`);
    monthBooks.forEach(b=>{
      const el=document.createElement("article");el.className="book";el.tabIndex=0;el.setAttribute("aria-label",`${b.title}, de ${b.author}. Valoración ${b.rating} de 5. Pulsa para editar.`);
      el.style.setProperty("--cover",COLORS[b.color]||COLORS.plum);
      el.innerHTML=`<div class="book-inner"><div class="book-spine"><span class="spine-title">${safe(b.title)}</span><span class="spine-author">${safe(b.author)}</span></div><div class="book-cover">${b.image?`<img class="cover-photo" src="${safe(b.image)}" alt="Portada de ${safe(b.title)}">`:`<div class="cover-art"></div>`}<div class="cover-shade"></div><div class="cover-cover-title">${safe(b.title)}</div><div class="cover-author">${safe(b.author)}</div><div class="cover-rating">${stars(b.rating)} <small>${Number(b.rating).toFixed(1)}</small></div></div></div>`;
      el.addEventListener("click",()=>editBook(b.id));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();editBook(b.id);}});
      group.appendChild(el);
    });
    shelf.appendChild(group);
  });
}
function initForm(){
  $("monthInput").innerHTML=MONTHS.map((m,i)=>`<option value="${i}">${m}</option>`).join("");
  const years=Array.from({length:15},(_,i)=>2025+i);
  $("yearInput").innerHTML=years.map(y=>`<option value="${y}">${y}</option>`).join("");
  $("summaryYear").innerHTML=years.map(y=>`<option value="${y}">${y}</option>`).join("");
  $("summaryYear").value=2025;
}
function openAdd(){ $("bookForm").reset();$("bookId").value="";$("imagePreviewWrap").classList.add("hidden");$("imagePreview").src="";currentImage="";$("dialogTitle").textContent="Añadir un libro";$("dialogEyebrow").textContent="NUEVA HISTORIA";$("deleteBook").classList.add("hidden");$("yearInput").value=2025;$("ratingInput").value=4.5;$("bookDialog").showModal();}
function editBook(id){const b=books.find(x=>x.id===id);if(!b)return;currentImage=b.image||"";$("imageInput").value="";if(currentImage){$("imagePreview").src=currentImage;$("imagePreviewWrap").classList.remove("hidden");}else{$("imagePreviewWrap").classList.add("hidden");$("imagePreview").src="";}$("bookId").value=b.id;$("titleInput").value=b.title;$("authorInput").value=b.author;$("monthInput").value=b.month;$("yearInput").value=b.year;$("ratingInput").value=b.rating;$("colorInput").value=b.color;$("noteInput").value=b.note||"";$("dialogTitle").textContent="Editar libro";$("dialogEyebrow").textContent="TU COLECCIÓN";$("deleteBook").classList.remove("hidden");$("bookDialog").showModal();}
let currentImage="";
function closeDialog(){$("bookDialog").close();}
function processImage(file){if(!file)return;if(!["image/jpeg","image/png","image/webp"].includes(file.type)){alert("Selecciona una imagen JPG, PNG o WebP.");$("imageInput").value="";return;}const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const max=1100,scale=Math.min(1,max/Math.max(img.width,img.height));const canvas=document.createElement("canvas");canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);currentImage=canvas.toDataURL("image/jpeg",0.84);$("imagePreview").src=currentImage;$("imagePreviewWrap").classList.remove("hidden");};img.onerror=()=>alert("No se pudo abrir esa imagen.");img.src=reader.result;};reader.readAsDataURL(file);}
$("imageInput").addEventListener("change",e=>processImage(e.target.files[0]));
$("removeImage").addEventListener("click",()=>{currentImage="";$("imageInput").value="";$("imagePreview").src="";$("imagePreviewWrap").classList.add("hidden");});
$("bookForm").addEventListener("submit",e=>{e.preventDefault();const rating=Number($("ratingInput").value);if(rating<1||rating>5||!Number.isFinite(rating)){alert("La valoración debe estar entre 1 y 5.");return;}const id=$("bookId").value;const item={id:id||`book-${Date.now()}`,title:$("titleInput").value.trim(),author:$("authorInput").value.trim(),month:Number($("monthInput").value),year:Number($("yearInput").value),rating,color:$("colorInput").value,image:currentImage,note:$("noteInput").value.trim()};if(!item.title||!item.author)return;if(id)books=books.map(b=>b.id===id?item:b);else books.push(item);save();renderShelf();renderSummary();closeDialog();});
$("deleteBook").addEventListener("click",()=>{const id=$("bookId").value;if(id&&confirm("¿Eliminar este libro de tu biblioteca?")){books=books.filter(b=>b.id!==id);save();renderShelf();renderSummary();closeDialog();}});
$("openAdd").addEventListener("click",openAdd);$("closeDialog").addEventListener("click",closeDialog);$("cancelDialog").addEventListener("click",closeDialog);
function renderSummary(){
 const year=Number($("summaryYear").value||2025), list=books.filter(b=>Number(b.year)===year);
 $("statBooks").textContent=list.length;$("statRating").textContent=list.length?(list.reduce((s,b)=>s+Number(b.rating),0)/list.length).toFixed(1):"—";
 const authors={};list.forEach(b=>authors[b.author]=(authors[b.author]||0)+1);
 const topAuthor=Object.entries(authors).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"es"))[0];
 $("statTopAuthor").textContent=topAuthor?topAuthor[0]:"—";
 $("statTopAuthorCount").textContent=topAuthor?`${topAuthor[1]} ${topAuthor[1]===1?"libro leído":"libros leídos"}`:"sin lecturas registradas";
 const counts=MONTHS.map((_,i)=>list.filter(b=>Number(b.month)===i).length),max=Math.max(...counts,1),best=Math.max(...counts);
 $("statMonth").textContent=best?MONTHS[counts.indexOf(best)]:"—";
 $("monthlyChart").innerHTML=counts.map((n,i)=>`<div class="month-column"><span class="month-count">${n||""}</span><div class="stack">${Array.from({length:n},()=>"<span></span>").join("")}</div><span class="month-name">${MONTHS[i].slice(0,3).toUpperCase()}</span></div>`).join("");
 const sorted=Object.entries(authors).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],"es"));
 $("authorsList").innerHTML=sorted.length?sorted.map(([name,count])=>`<li><span>${safe(name)}</span><span class="author-count">${count} ${count===1?"libro":"libros"}</span></li>`).join(""):'<li class="empty-state">Todavía no hay lecturas para este año.</li>';
 $("yearBooks").innerHTML=list.length?list.slice().sort((a,b)=>a.month-b.month||a.title.localeCompare(b.title,"es")).map(b=>`<div class="year-book"><span>${safe(b.title)}<br><small>${safe(b.author)} · ${MONTHS[b.month]}</small></span><span class="rating">${Number(b.rating).toFixed(1)} ★</span></div>`).join(""):'<p class="empty-state">Añade un libro para empezar a construir tu resumen.</p>';
}
document.querySelectorAll(".nav-link").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".nav-link").forEach(x=>x.classList.toggle("active",x===btn));$("libraryView").classList.toggle("hidden",btn.dataset.view!=="library");$("summaryView").classList.toggle("hidden",btn.dataset.view!=="summary");if(btn.dataset.view==="summary")renderSummary();}));
$("summaryYear").addEventListener("change",renderSummary);
$("libraryYear").addEventListener("change",renderShelf);
initForm();renderShelf();renderSummary();