// Sample movie data (you can later fetch this from an API)
const featuredMovies = [
  {
    title: "Money Heist",
    description: "A criminal mastermind who goes by 'The Professor' has a plan to pull off the biggest heist in recorded history.",
    image: "https://m.media-amazon.com/images/M/MV5BZWFlMmZkZDQtNGRhNC00MDUzLTljYTgtNmU4ZjI1OGRhMzc3XkEyXkFqcGdeQXVyNjc3OTE4Nzk@._V1_FMjpg_UX1000_.jpg"
  },
  {
    title: "Squid Game",
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games—with deadly stakes.",
    image: "https://m.media-amazon.com/images/M/MV5BMzZjMmFlNDQtZDkxMi00YjQ0LTgxYzctN2E4ZTRhZTgzZTBlXkEyXkFqcGdeQXVyMTUwMzM5ODkz._V1_.jpg"
  },
  {
    title: "Wednesday",
    description: "Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy.",
    image: "https://m.media-amazon.com/images/M/MV5BZDBmYjZkNzAtNDE2Ny00ZDBlLTk4ZWEtYmMyNmE3ZDQ0YjEwXkEyXkFqcGdeQXVyMTUyNjc3NDQ4._V1_.jpg"
  }
];


const banner = document.querySelector(".banner");
const bannerTitle = document.querySelector(".banner-title");
const bannerDescription = document.querySelector(".banner-description");


function setRandomBanner() {
  const randomIndex = Math.floor(Math.random() * featuredMovies.length);
  const movie = featuredMovies[randomIndex];

  banner.style.backgroundImage = `url('${movie.image}')`;
  bannerTitle.textContent = movie.title;
  bannerDescription.textContent = movie.description;
}


window.onload = () => {
  setRandomBanner();
};
