const postBtn = document.getElementById("postBtn");
const usernameInput = document.getElementById("username");
const messageInput = document.getElementById("message");
const posts = document.getElementById("posts");

// 投稿
postBtn.addEventListener("click", async () => {
  const name = usernameInput.value.trim() || "匿名";
  const text = messageInput.value.trim();
  if (text === "") return;

  await db.collection("posts").add({
    name: name,
    text: text,
    date: firebase.firestore.FieldValue.serverTimestamp()
  });

  messageInput.value = "";
});

// 全員分をリアルタイム表示
db.collection("posts")
  .orderBy("date", "desc")
  .onSnapshot(snapshot => {
    posts.innerHTML = "";

    snapshot.forEach(doc => {
      const data = doc.data();
      const li = document.createElement("li");
      li.className = "post";

      const date = data.date
        ? new Date(data.date.seconds * 1000).toLocaleString()
        : "";

      li.innerHTML = `
        <p class="name">${data.name}</p>
        <p class="date">${date}</p>
        <p class="text">${data.text}</p>
      `;

      posts.appendChild(li);
    });
  });
