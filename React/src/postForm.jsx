// import axios from "axios";
// import React, { useState } from "react";

// function PostForm() {
//   const [userID, setUserID] = useState("");
//   const [title, setTitle] = useState("");
//   const [body, setBody] = useState("");

//   const changeHandler = (e) => {
//     const { name, value } = e.target;
//     if (name === "userID") {
//       setUserID(value);
//     } else if (name === "title") {
//       setTitle(value);
//     } else if (name === "body") {
//       setBody(value);
//     }
//   };

//   const submitHandler = (e) => {
//     e.preventDefault();
//     const newPost = {
//       userId: userID,
//       title: title,
//       body: body,
//     };
//     console.log(newPost);

//     axios
//       .post("https://jsonplaceholder.typicode.com/posts", newPost)
//       .then((response) => {
//         console.log("✅ Post created successfully:", response.data);
//         alert("Post created successfully!");
//       })
//       .catch((error) => {
//         console.error("❌ Error creating post:", error);
//         alert("Something went wrong!");
//       });
//   };

//   // ✅ The form should be returned here, not inside submitHandler
//   return (
//     <form onSubmit={submitHandler}>
//       <label> Enter UserID </label>
//       <br />
//       <input
//         type="text"
//         name="userID"
//         placeholder="Enter User ID"
//         value={userID}
//         onChange={changeHandler}
//       />
//       <br />

//       <label> Enter Title </label>
//       <br />
//       <input
//         type="text"
//         name="title"
//         placeholder="Enter Title"
//         value={title}
//         onChange={changeHandler}
//       />
//       <br />

//       <label> Enter Body </label>
//       <br />
//       <input
//         type="text"
//         name="body"
//         placeholder="Enter Body"
//         value={body}
//         onChange={changeHandler}
//       />
//       <br />

//       <h3>Preview:</h3>
//       <p>UserID: {userID}</p>
//       <p>Title: {title}</p>
//       <p>Body: {body}</p>

//       <button type="submit">Submit</button>
//     </form>
//   );
// }

// export default PostForm;


import axios from "axios";
import React, { useState } from "react";

function PostForm() {
  const [formData, setFormData] = useState({
    userId: "",
    title: "",
    body: "",
  });


  const changeHandler = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        formData
      );

      console.log("Post created successfully:", response.data);
      alert("Post created successfully!");
    } catch (error) {
      console.error("Error creating post:", error);
      alert("Something went wrong!");
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <label> Enter UserID </label>
      <br />
      <input
        type="text"
        name="userId"
        placeholder="Enter User ID"
        value={formData.userId}
        onChange={changeHandler}
      />
      <br />

      <label> Enter Title </label>
      <br />
      <input
        type="text"
        name="title"
        placeholder="Enter Title"
        value={formData.title}
        onChange={changeHandler}
      />
      <br />

      <label> Enter Body </label>
      <br />
      <input
        type="text"
        name="body"
        placeholder="Enter Body"
        value={formData.body}
        onChange={changeHandler}
      />
      <br />

      <h3>Preview:</h3>
      <p>UserID: {formData.userId}</p>
      <p>Title: {formData.title}</p>
      <p>Body: {formData.body}</p>

      <button type="submit">Submit</button>
    </form>
  );
}

export default PostForm;

