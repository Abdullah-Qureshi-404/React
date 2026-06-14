import { useRef } from "react";

function MyForm() {
  // Create two refs, one for each input
  const firstNameRef = useRef(null);
  const lastNameRef = useRef(null);

  const focusFirstName = () => {
    firstNameRef.current.focus(); // focus on first name input
  };

  const focusLastName = () => {
    lastNameRef.current.focus(); // focus on last name input
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Refs Example with Multiple Inputs</h2>

      <div>
        <input ref={firstNameRef} type="text" placeholder="First Name" />
      </div>
      <div style={{ marginTop: "10px" }}>
        <input ref={lastNameRef} type="text" placeholder="Last Name" />
      </div>

      <div style={{ marginTop: "20px" }}>
        <button onClick={focusFirstName}>Focus First Name</button>
        <button onClick={focusLastName} style={{ marginLeft: "10px" }}>
          Focus Last Name
        </button>
      </div>
    </div>
  );
}
// function MyForm() {
//   const number = useRef(0); // make a box, start with 0

//   function increase() {
//     number.current = number.current + 1; // update the box
//     console.log("Number is:", number.current);
//   }

//   return <button onClick={increase}>Increase</button>;
// }

export default MyForm;
