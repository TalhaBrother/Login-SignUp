import { getAuth, signInWithEmailAndPassword,provider,GoogleAuthProvider,signInWithPopup,Fbprovider,FacebookAuthProvider } from "./config.js";

const auth = getAuth();
let Login = async () => {
    try {
        let email = document.querySelector("#loginEmail").value
        let password = document.querySelector("#loginPass").value


        await signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {

                const user = userCredential.user;
                swal("Logging in...");
                // alert("Logging In...")
                // ...
            })
    

} catch (error) {
    console.error("Login Error!", error)
}
}
document.querySelector("#loginBtn").addEventListener("click", () => {
    Login()
})
let LoginGoogle=async()=>{
    try {
     await signInWithPopup(auth, provider)
  .then((result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    // The signed-in user info.
    const user = result.user;
    // IdP data available using getAdditionalUserInfo(result)
    // ...
  })
        
    } catch (error) {
        console.error("Google Login Error!",error)
    }
}

document.querySelector("#GoogleBtn").addEventListener("click",()=>{
    LoginGoogle()
})

let loginFB=async()=>{
  await  signInWithPopup(auth, Fbprovider)
  .then((result) => {
    // The signed-in user info.
    const user = result.user;

    // This gives you a Facebook Access Token. You can use it to access the Facebook API.
    const credential = FacebookAuthProvider.credentialFromResult(result);
    const accessToken = credential.accessToken;

    // IdP data available using getAdditionalUserInfo(result)
    // ...
  })
  .catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    // The email of the user's account used.
    const email = error.customData.email;
    // The AuthCredential type that was used.
    const credential = FacebookAuthProvider.credentialFromError(error);

    // ...
  });
}

document.querySelector("#FbBtn").addEventListener("click",()=>{
    loginFB()
})