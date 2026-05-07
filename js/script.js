const fetchPosts = async () => {
  try {
    const res = await fetch("https://apis.scrimba.com/jsonplaceholder/posts");
    if (!res.ok) throw new Error(`HTTP Status Error: ${res.status}`);
    const data = await res.json();
    return data
  } catch (err) {
    console.error(err);
  }
};

const sliceLastFivePosts = (posts) => posts.slice(0, 5)

const renderPostHTML = (posts) => {
  let postHTML = ``
  posts.forEach(post => postHTML += `
    <div class='post'>
      <h2 class='post-title'>
      ${post.title}:
      </h2>
      <p class='post-body'>
      ${post.body}
      </p>
    </div>
    `)
  document.querySelector('#post-div').innerHTML = postHTML
}

const init = async () => {
  const allPosts = await fetchPosts();
  const fivePosts = sliceLastFivePosts(allPosts)
  renderPostHTML(fivePosts)
}

init()