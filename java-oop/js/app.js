const postForm = document.getElementById("post-form");
let i = 0;
const postList = document.getElementById("post-list");
class Post {
  constructor(title, author, body) {
    this.title = title;
    this.author = author;
    this.body = body;
  }
  addPostToList() {
    const list = document.getElementById("post-list");
    const row = document.createElement("tr");

    row.innerHTML = `<th>${this.title}</th>
                        <td>${this.author}</td>
                        <td>${this.body}</td>
                        <td> <i class="bi bi-x-lg text-danger delete "></i></td>`;

    list.append(row);
  }

  clearFildes() {
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("body").value = "";
  }

  showAlert(message, className) {
    if (i === 1) {
      return;
    }
    const div = document.createElement("div");
    div.className = `alert alert-${className}`;
    div.appendChild(document.createTextNode(message));
    const col = document.querySelector(".col-sm-8");

    const form = document.querySelector("#post-form");
    col.insertBefore(div, form);

    i++;

    setTimeout(function () {
      document.querySelector(".alert").remove();
      i = 0;
    }, 3000);
  }
  deletePost(target) {
    target.parentElement.parentElement.remove();
  }
}

class Store {
  static getPosts() {
    let posts;
    if (localStorage.getItem("posts") === null) {
      posts = [];
    } else {
      posts = JSON.parse(localStorage.getItem("posts"));
    }

    return posts;
  }
  static displayPosts() {
    const posts = Store.getPosts();

    posts.forEach(function (post) {
      const newPost = new Post(post.title, post.author, post.body);

      newPost.addPostToList();
    });
  }
  static addPosts(newpost) {
    const posts = Store.getPosts();

    posts.push(newpost);

    localStorage.setItem("posts", JSON.stringify(posts));
  }

  static removePosts(title , author , body ) {
    const posts = Store.getPosts();

    posts.forEach(function (post,index) {
      if (post.title === title && post.author === author && post.body === body ) {
        
        posts.splice(index, 1);
      }
    });

    localStorage.setItem("posts", JSON.stringify(posts));
  }
}

const sabtShod = function (e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const body = document.getElementById("body").value;

  const newPost = new Post(title, author, body);

  newPost.clearFildes();
  if (title === "" || author === "" || body === "") {
    newPost.showAlert("تمام فیلد ها الزامی هستند !", "danger");
  } else {
    newPost.showAlert("پست اضافه شد", "success");
    Store.addPosts(newPost);
    newPost.addPostToList(newPost.title, newPost.author, newPost.body);
  }
};

const deleteIcon = function (e) {
  const newPost = new Post();
  const title = e.target.parentElement.parentElement.firstElementChild.textContent;
  const author = e.target.parentElement.parentElement.firstElementChild.nextElementSibling.textContent;
  const body = e.target.parentElement.parentElement.firstElementChild.nextElementSibling.nextElementSibling.textContent;
  Store.removePosts(title , author , body);


  if (e.target.classList.contains("delete")) {
    newPost.deletePost(e.target);
    newPost.showAlert("پست حذف شد ", "success");
  }

  e.preventDefault();
};

document.addEventListener("DOMContentLoaded", Store.displayPosts());
postForm.addEventListener("submit", sabtShod);
postList.addEventListener("click", deleteIcon);
