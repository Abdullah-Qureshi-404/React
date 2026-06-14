import React, { useEffect, useState } from "react";
import axios from "axios";

function Components() {
  const [post, setPost] = useState([]);
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        setPost(res.data);
      })
      .catch((err) => {
        console.log("Error Fetching post: ", err);
      });
  }, []);

  return (
    <div>
      {post.map((posts) => (
        <div key={posts.id}>
          <h3>
            <b>UserID: </b>
            {posts.userId}
          </h3>
          <h3>
            <b>ID: </b>
            {posts.id}
          </h3>
          <h3>
            <b>Title: </b>
            {posts.title}
          </h3>
          <p>
            <b>Body: </b>
            {posts.body}
          </p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Components;
