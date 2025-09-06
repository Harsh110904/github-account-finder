const profileCard = document.getElementById("profileCard");
const loadingSkeleton = document.getElementById("loadingSkeleton");
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.querySelector("#searchInput"); // fixed

function showLoader() {
  loadingSkeleton.classList.remove("hidden");
  profileCard.classList.add("hidden");
}

function hideLoader() {
  loadingSkeleton.classList.add("hidden");
  profileCard.classList.remove("hidden");
}

function getProfileData(username) {
  return fetch(`https://api.github.com/users/${username}`)
    .then(raw => {
      if (!raw.ok) throw new Error("User not found");
      return raw.json();
    });
}

function getRepos(username) {
  return fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`)
    .then(raw => {
      if (!raw.ok) throw new Error("Failed to fetch repos...");
      return raw.json();
    });
}

getRepos("async")
  .then(function (data) {
    console.log(data)
  })
  .catch(function (error) {
    console.error("Error:", error.message);
  });

searchBtn.addEventListener("click", function () {
  const username = searchInput.value.trim(); // fixed
  if (!username) return;

  showLoader();

  getProfileData(username)
    .then(data => {
      document.getElementById("avatar").src = data.avatar_url;
      document.getElementById("name").textContent = data.name || data.login;
      document.getElementById("bio").textContent = data.bio || "No bio available";
      document.getElementById("followers").textContent = `Followers: ${data.followers}`;
      document.getElementById("repos").textContent = `Repos: ${data.public_repos}`;
      hideLoader();
    })
    .catch(err => {
      hideLoader();
      alert(err.message);
    });
});

