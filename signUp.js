import { getAuth, createUserWithEmailAndPassword } from "./config.js";



const auth = getAuth();
let signUp = async () => {
  try {
    let email = document.querySelector("#signEmail").value
    let password = document.querySelector("#signPass").value

    await createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed up 
        const user = userCredential.user;
        swal("Signing in...");
        // alert("Signing In...")
        // ...
      })
  } catch (error) {
    console.error("SignUp Error!", error)
  }
}

document.querySelector("#signBtn").addEventListener("click", () => {
  signUp()
})