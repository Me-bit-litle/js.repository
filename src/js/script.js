const numberOfFilms = prompt('Скільки фільмів ви переглянули?', '1');


const personalMovieDB = {
    count: numberOfFilms,
    movies: {},
    actors: {},
    genres: [],
    privat: false,
};

const a = prompt('Один з останніх фільмів?', ''),
      b = prompt('Яку оцінку ви дасте йому?', '1'),
      c = prompt('Один з останніх фільмів?', ''),
      d = prompt('Яку оцінку ви дасте йому?', '1');

personalMovieDB.movies[a] = b;
personalMovieDB.movies[c] = d;

console.log(personalMovieDB)