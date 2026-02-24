let movie_search_array = JSON.parse(localStorage.getItem("MY_MOVIE_LIST")) || [];

const THE_TEXT = document.querySelector(".THE_CONTENT");

const SEARCH_btn = document.querySelector('.SEARCH button');



SEARCH_btn.addEventListener('click' , GET_MOVIES);

async function GET_MOVIES() {

      const MOVIE = document.querySelector(".SEARCH input");

    const searched_movie_name = MOVIE.value;


const base_url = `https://api.themoviedb.org/3/search/movie?api_key=367f3cf63f766f468cdec4ca3ed883a0&query=${searched_movie_name}`;



  try{



  const Response = await fetch(base_url);

  const data = await Response.json();


  
  if (!data.results || data.results.length === 0) {
  alert(`${searched_movie_name} MOVIE IS NOT AVAILABLE.❌❌`);
  return;
}


movie_search_array.push(searched_movie_name)

localStorage.setItem("MY_MOVIE_LIST" , JSON.stringify(movie_search_array));

  console.log(movie_search_array);
  MOVIE.value = "";
  render();

  

      document.querySelector('.MOVIE_NAME h2').innerHTML = data.results[0].original_title;

    document.querySelector('.REAL_YEAR').innerHTML = data.results[0].
    release_date;
   // document.querySelector('.REAL_WRITER').innerHTML = 
    document.querySelector('.REAL_PLOT').innerHTML = data.results[0].overview;
   // document.querySelector('.REAL_ACTORS').innerHTML = 
  //  document.querySelector('.REAL_GENRE').innerHTML = 
document.querySelector('.IMAGE_OF_MOVIE img').src =
  "https://image.tmdb.org/t/p/w500" + data.results[0].poster_path;
    document.querySelector('.RATING').innerHTML = data.results[0].vote_average;


const movieId = data.results[0].id;

const credits_url = `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=367f3cf63f766f468cdec4ca3ed883a0`;

const creditResponse = await fetch(credits_url);
const creditData = await creditResponse.json();


const actors = creditData.cast
  .slice(0, 5)
  .map(actor => actor.name)
  .join(", ");

document.querySelector(".REAL_ACTORS").innerHTML = actors;


const writers = creditData.crew
  .filter(person =>
    person.job === "Writer" || person.job === "Screenplay"
  )
  .map(person => person.name)
  .join(", ");

document.querySelector(".REAL_WRITER").innerHTML = writers;
// ===== FETCH FULL MOVIE DETAILS (FOR GENRE) =====

const details_url = `https://api.themoviedb.org/3/movie/${movieId}?api_key=367f3cf63f766f468cdec4ca3ed883a0`;

const detailsResponse = await fetch(details_url);
const detailsData = await detailsResponse.json();

const genres = detailsData.genres
  .map(genre => genre.name)
  .join(", ");

document.querySelector(".REAL_GENRE").innerHTML = genres;
        

  }
  catch(error){
    console.log("ERROR OCCURED ");
  }

        
    
}

function render(){

  THE_TEXT.innerHTML = "";

  for(let i = 0 ; i < movie_search_array.length ; i++){
      THE_TEXT.innerHTML += `<h4>
          ${(i+1)}. ${movie_search_array[i]}
          <button class = delete_button onclick="DELETE(${i})"><img src= "clear.png"></button>
      
      </h4>`;
  }

}

  function DELETE(index){
    movie_search_array.splice(index , 1);
    localStorage.setItem("MY_MOVIE_LIST", JSON.stringify(movie_search_array));
    render();
  }



