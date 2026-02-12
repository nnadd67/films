const films = [
   {
      id: 1,
      title: "Godzilla y Kong",
      poster: "https://upload.wikimedia.org/wikipedia/en/b/be/Godzilla_x_kong_the_new_empire_poster.jpg",
      year: "2024",
      info: "Release date: 2024",
      genres: "Action info"
   },
   {
      id: 2,
      title: "Del revés 2",
      poster: "https://upload.wikimedia.org/wikipedia/en/2/22/Inside_Out_2_poster.jpg",
      year: "2024",
      info: "2024 | Sci-fi",
      genres: ""
   },
   {
      id: 3,
      title: "El reino del planeta de ...",
      poster: "https://upload.wikimedia.org/wikipedia/en/a/a8/Kingdom_of_the_Planet_of_the_Apes_poster.jpg",
      year: "2024",
      info: "2024 | Documentary Action",
      genres: ""
   },
   {
      id: 4,
      title: "Deadpool 3",
      poster: "https://upload.wikimedia.org/wikipedia/en/4/4c/Deadpool_%26_Wolverine_poster.jpg",
      year: "2021",
      info: "2021 | Action",
      genres: ""
   }
];

const container = document.getElementById('films-container');

function renderFilms() {
   container.innerHTML = '';

   films.forEach(film => {
      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
             <div class="favorite-btn">
                 <i class="fa-solid fa-heart"></i>
             </div>
             <div class="card-image-container">
                 <img src="${film.poster}" alt="${film.title}">
             </div>
             <div class="card-content">
                 <div class="card-title">${film.title}</div>
                 <div class="card-info">
                     <span>${film.info}</span>
                     ${film.genres ? `<span>${film.genres}</span>` : ''}
                 </div>
             </div>
         `;


      const heartBtn = card.querySelector('.favorite-btn');
      const heartIcon = heartBtn.querySelector('i');

      heartBtn.addEventListener('click', () => {
         if (heartIcon.classList.contains('fa-regular')) {
            heartIcon.classList.remove('fa-regular');
            heartIcon.classList.add('fa-solid');
            heartIcon.style.color = '#ff4081';
         } else {
            heartIcon.classList.add('fa-regular');
            heartIcon.classList.remove('fa-solid');
            heartIcon.style.color = '#6200ea';
         }
      });

      container.appendChild(card);
   });
}


renderFilms();