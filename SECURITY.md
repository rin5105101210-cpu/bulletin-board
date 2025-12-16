rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // postsコレクション
    match /posts/{postId} {

      // 読み取りは全員OK
      allow read: if true;

      // 書き込みは条件付きでOK
      allow create: if
        request.resource.data.name is string &&
        request.resource.data.text is string &&
        request.resource.data.text.size() <= 200 &&
        request.resource.data.date is timestamp;

      // 更新・削除は禁止（とりあえず）
      allow update, delete: if false;
    }
  }
}
