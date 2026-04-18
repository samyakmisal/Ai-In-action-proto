(function () {
  const data = window.campusCircleData;
  const page = document.body.dataset.page;

  function renderStars(rating) {
    const rounded = Math.round(Number(rating));
    return `${"★".repeat(rounded)}${"☆".repeat(5 - rounded)}`;
  }

  function profileCard(profile) {
    const hobbyTags = profile.hobbies.map((hobby) => `<span class="tag">${hobby}</span>`).join("");
    return `
      <article class="profile-card">
        <div class="profile-header">
          <img src="${profile.image}" alt="${profile.name} profile photo">
          <div>
            <div class="profile-name-row">
              <div>
                <h3>${profile.name}</h3>
                <p>${profile.title}</p>
              </div>
              <span class="price-badge">${profile.price}</span>
            </div>
            <div class="review-row">
              <span class="review-chip">${renderStars(profile.rating)} ${profile.rating}</span>
              <span class="review-chip">${profile.reviews} reviews</span>
            </div>
          </div>
        </div>
        <div class="profile-meta">
          <p>${profile.bio}</p>
          <div class="tag-row">${hobbyTags}</div>
          <div class="meta-row">
            <div class="meta-card">
              <strong>${profile.works}</strong>
              <span>submitted works</span>
            </div>
            <div class="meta-card">
              <strong>${profile.rating}/5</strong>
              <span>student rating</span>
            </div>
          </div>
          <div class="sample-work">
            <img src="${profile.workImage}" alt="${profile.name} work sample">
            <div>
              <strong>Past work highlight</strong>
              <p>${profile.review}</p>
            </div>
          </div>
          <div class="student-note">${profile.note}</div>
        </div>
      </article>
    `;
  }

  function mentorCard(mentor) {
    return `
      <article class="mentor-card">
        <img class="mentor-avatar" src="${mentor.image}" alt="${mentor.name} mentor photo">
        <div>
          <h3>${mentor.name}</h3>
          <p><strong>${mentor.subject}</strong> • ${mentor.mode}</p>
          <p>${mentor.description}</p>
          <div class="tag-row">
            <span class="tag">${mentor.price}</span>
            <span class="tag">${mentor.freeOption}</span>
            <span class="tag">${renderStars(mentor.rating)} ${mentor.rating}</span>
          </div>
        </div>
        <div class="mentor-actions">
          <span class="status-pill">${mentor.price}</span>
          <a class="button button-primary" href="#">Book session</a>
        </div>
      </article>
    `;
  }

  function marketplaceCard(item) {
    return `
      <article class="market-card">
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="market-meta">
          <span class="tag">${item.price}</span>
          <span class="tag">${item.alternate}</span>
          <span class="tag">${item.size}</span>
        </div>
        <p>${item.seller}</p>
        <a class="button button-secondary" href="#">View details</a>
      </article>
    `;
  }

  if (page === "home") {
    document.getElementById("featuredProfiles").innerHTML = data.featuredProfiles.map(profileCard).join("");
  }

  if (page === "profiles") {
    const allProfiles = [...data.featuredProfiles, ...data.extraProfiles];
    document.getElementById("allProfiles").innerHTML = allProfiles.map(profileCard).join("");
  }

  if (page === "mentors") {
    document.getElementById("mentorCards").innerHTML = data.mentors.map(mentorCard).join("");
  }

  if (page === "marketplace") {
    document.getElementById("marketplaceCards").innerHTML = data.marketplace.map(marketplaceCard).join("");
  }
})();
