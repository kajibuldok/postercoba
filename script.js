const movies=[
  {id:1,title:"The Silent Sea",year:2021,rating:"8.0",poster:"https://i.imgur.com/6b7Qf8v.jpg",watch:"#"},
  {id:2,title:"Inception",year:2010,rating:"8.8",poster:"https://i.imgur.com/2l5XWqK.jpg",watch:"#"},
  {id:3,title:"Parasite",year:2019,rating:"8.6",poster:"https://i.imgur.com/rQ1p9fK.jpg",watch:"#"},
  {id:4,title:"Interstellar",year:2014,rating:"8.6",poster:"https://i.imgur.com/3jLPB46.jpg",watch:"#"},
  {id:5,title:"Film Baru",year:2025,rating:"9.0",poster:"https://i.ibb.co.com/8gXPDJb5/Screenshot-4.png",watch:"#"},
  {id:6, title:"Film Hebat", year:2025, rating:"9.5", poster:"https://i.ibb.co/YourNewPoster.png", watch:"#"},
  {id:7,title:"The Silent Sea",year:2021,rating:"8.0",poster:"https://i.imgur.com/6b7Qf8v.jpg",watch:"#"},
  {id:8,title:"Inception",year:2010,rating:"8.8",poster:"https://i.imgur.com/2l5XWqK.jpg",watch:"#"},
  {id:9,title:"Parasite",year:2019,rating:"8.6",poster:"https://i.imgur.com/rQ1p9fK.jpg",watch:"#"},
  {id:10,title:"Interstellar",year:2014,rating:"8.6",poster:"https://i.imgur.com/3jLPB46.jpg",watch:"#"},
  {id:11,title:"Film Baru",year:2025,rating:"9.0",poster:"https://i.ibb.co.com/8gXPDJb5/Screenshot-4.png",watch:"#"},
  {id:12, title:"Film Hebat", year:2025, rating:"9.5", poster:"https://i.ibb.co/YourNewPoster.png", watch:"#"},
  {id:13,title:"The Silent Sea",year:2021,rating:"8.0",poster:"https://i.imgur.com/6b7Qf8v.jpg",watch:"#"},
  {id:14,title:"Inception",year:2010,rating:"8.8",poster:"https://i.imgur.com/2l5XWqK.jpg",watch:"#"},
  {id:15,title:"Parasite",year:2019,rating:"8.6",poster:"https://i.imgur.com/rQ1p9fK.jpg",watch:"#"},
  {id:16,title:"Interstellar",year:2014,rating:"8.6",poster:"https://i.imgur.com/3jLPB46.jpg",watch:"#"},
  {id:17,title:"Film Baru",year:2025,rating:"9.0",poster:"https://i.ibb.co.com/8gXPDJb5/Screenshot-4.png",watch:"#"},
  {id:18, title:"Film Hebat", year:2025, rating:"9.5", poster:"https://i.ibb.co/YourNewPoster.png", watch:"#"},
  {id:19,title:"The Silent Sea",year:2021,rating:"8.0",poster:"https://i.imgur.com/6b7Qf8v.jpg",watch:"#"},
  {id:20,title:"Inception",year:2010,rating:"8.8",poster:"https://i.imgur.com/2l5XWqK.jpg",watch:"#"},
  {id:21,title:"Parasite",year:2019,rating:"8.6",poster:"https://i.imgur.com/rQ1p9fK.jpg",watch:"#"},
  {id:22,title:"Interstellar",year:2014,rating:"8.6",poster:"https://i.imgur.com/3jLPB46.jpg",watch:"#"},
  {id:23,title:"Film Baru",year:2025,rating:"9.0",poster:"https://i.ibb.co.com/8gXPDJb5/Screenshot-4.png",watch:"#"},
  {id:24, title:"Film Hebat", year:2025, rating:"9.5", poster:"https://i.ibb.co/YourNewPoster.png", watch:"#"},
  {id:25, title:"Film Hebat", year:2025, rating:"9.5", poster:"https://i.ibb.co/YourNewPoster.png", watch:"#"},
  {id:26,title:"The Silent Sea",year:2021,rating:"8.0",poster:"https://i.imgur.com/6b7Qf8v.jpg",watch:"#"},
  {id:27,title:"Inception",year:2010,rating:"8.8",poster:"https://i.imgur.com/2l5XWqK.jpg",watch:"#"},
  {id:28,title:"Parasite",year:2019,rating:"8.6",poster:"https://i.imgur.com/rQ1p9fK.jpg",watch:"#"},
  {id:29,title:"Interstellar",year:2014,rating:"8.6",poster:"https://i.imgur.com/3jLPB46.jpg",watch:"#"},
  {id:30,title:"Film Baru",year:2025,rating:"9.0",poster:"https://i.ibb.co.com/8gXPDJb5/Screenshot-4.png",watch:"#"},
  {id:31, title:"Film Hebat", year:2025, rating:"9.5", poster:"https://i.ibb.co/YourNewPoster.png", watch:"#"},
];

const moviesGrid=document.getElementById("moviesGrid");
const searchInput=document.getElementById("searchInput");
const paginationDiv=document.getElementById("pagination");

let currentPage=1;
const itemsPerPage=27; // <-- diganti menjadi 27 poster per halaman

function renderMovies(page){
  moviesGrid.innerHTML="";
  const start=(page-1)*itemsPerPage;
  const end=start+itemsPerPage;
  const list=movies.slice(start,end);
  if(list.length===0){
    moviesGrid.innerHTML="<div style='grid-column:1/-1;color:#94a3b8;text-align:center;padding:20px'>Tidak ada film ditemukan</div>";
    return;
  }
  list.forEach(m=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<img class="poster" src="${m.poster}" alt="${m.title}"/>
      <div class="movie-title">${m.title}</div>
      <div class="meta">${m.year} • Rating: ${m.rating}</div>
      <a class="btn-primary" href="${m.watch}" target="_blank">Tonton</a>
    `;
    moviesGrid.appendChild(card);
  });
  renderPagination();
}

function renderPagination(){
  paginationDiv.innerHTML="";
  const totalPages=Math.ceil(movies.length/itemsPerPage);
  for(let i=1;i<=totalPages;i++){
    const btn=document.createElement("button");
    btn.textContent=i;
    if(i===currentPage) btn.classList.add("active");
    btn.addEventListener("click",()=>{currentPage=i;renderMovies(currentPage);});
    paginationDiv.appendChild(btn);
  }
}

searchInput.addEventListener("input",()=>{
  const q=searchInput.value.toLowerCase();
  const filtered=movies.filter(m=>m.title.toLowerCase().includes(q));
  moviesGrid.innerHTML="";
  currentPage=1;
  if(filtered.length===0){
    moviesGrid.innerHTML="<div style='grid-column:1/-1;color:#94a3b8;text-align:center;padding:20px'>Tidak ada film ditemukan</div>";
    paginationDiv.innerHTML="";
    return;
  }
  const start=(currentPage-1)*itemsPerPage;
  const end=start+itemsPerPage;
  filtered.slice(start,end).forEach(m=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<img class="poster" src="${m.poster}" alt="${m.title}"/>
      <div class="movie-title">${m.title}</div>
      <div class="meta">${m.year} • Rating: ${m.rating}</div>
      <a class="btn-primary" href="${m.watch}" target="_blank">Tonton</a>
    `;
    moviesGrid.appendChild(card);
  });
});

document.getElementById("clearBtn").addEventListener("click",()=>{
  searchInput.value="";
  currentPage=1;
  renderMovies(currentPage);
});

renderMovies(currentPage);
