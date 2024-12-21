import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { IoMdEyeOff } from "react-icons/io";
import { IoEyeSharp } from "react-icons/io5";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "react-toastify";

const Registration = () => {
  const { createNewUser, setUser, updateUserProfile, GoogleLogin } =
    useContext(AuthContext);

  const [err, setErr] = useState("");
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  // const navigate = useNavigate();
  // ------------------------HandleSubmit--------------------------------
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get("name");
    const email = form.get("email");
    const password = form.get("password");
    const photo = form.get("photo");
    const terms = form.get("terms");

    console.table({ name, email, password, photo, terms });

    setErr("");
    setSuccess(false);

    if (password.length <= 6) {
      setErr("Password must be more than 6 characters.");
      toast.warning("Password must be more than 6 characters.");
      return;
    }

    if (!terms) {
      setErr("Please Accept Terms & Condition");
      toast.warning("Please Accept Terms & Condition");
      return;
    }

    const regex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
    if (!regex.test(password)) {
      setErr(
        "Password must contain more than six characters, one number, one uppercase letter, and one special character."
      );
      toast.warning(
        "Password must contain more than six characters, one number, one uppercase letter, and one special character."
      );
      return;
    }

    // Create new user
    createNewUser(email, password)
      .then((result) => {
        const user = result.user;
        setUser(user);
        setSuccess(true);
        toast.success("Sign up successfully.");
        console.log(user);
      })
      .catch((error) => {
        console.log("ERROR IN REGISTER --", error.message);
        toast.warning(`Error: ${error.message}`);
        setSuccess(false);
      });
  };

  // --------------------------------------------------------------------

  return (
    <div className="px-4">
      <div className="flex h-full items-center justify-center md:p-0">
        <div className="flex h-full w-full overflow-hidden rounded-xl shadow-md">
          <div className="relative hidden items-center justify-center bg-blue-300 md:flex md:w-[50%]">
            <div className="absolute -top-2 left-[20%] h-16 w-16 rounded-full bg-gradient-to-br from-white via-blue-300 to-blue-400"></div>
            <div className="absolute bottom-[18%] left-[20%] h-20 w-20 rounded-full bg-gradient-to-br from-white via-blue-300 to-blue-400"></div>
            <div className="absolute -right-7 top-[50%] h-14 w-14 -translate-y-1/2 rounded-full bg-gradient-to-br from-white via-blue-300 to-blue-400 transition-all"></div>
            <div className="absolute left-[50%] top-[22%] h-24 w-24 -translate-x-1/2 rounded-full bg-gradient-to-br from-white via-blue-300 to-blue-400"></div>
            <div className="z-10 space-y-2 text-center">
              <h2 className="text-5xl font-medium text-blue-500/80">
                Welcome{" "}
              </h2>
              {/* <p className="animate-pulse text-sm text-white/60">
                Product Recommendation System Website
              </p> */}

              <img
                src="https://cdn.prod.website-files.com/65702cb922266947aed0df47/6756d4bfc3379cf09528b705_65702cb922266947aed0e72e_product_recomendation_engine.png"
                alt=""
              />
            </div>
          </div>

          <div className="flex w-full flex-col justify-center bg-white py-10 lg:w-[60%] dark:bg-zinc-900">
            <h2 className="pb-8 text-center text-3xl font-semibold tracking-tight text-blue-400">
              Sign Up
            </h2>
            <form
              onSubmit={handleSubmit}
              className="flex w-full flex-col items-center justify-center gap-4"
            >
              <input
                className="w-[80%] rounded-lg border border-blue-400 bg-transparent py-2 pl-4 text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-300/50 md:w-[60%] dark:text-zinc-400"
                type="name"
                placeholder="Name"
                name="name"
              />
              <input
                className="w-[80%] rounded-lg border border-blue-400 bg-transparent py-2 pl-4 text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-300/50 md:w-[60%] dark:text-zinc-400"
                type="email"
                placeholder="Email"
                name="email"
              />
              <input
                className="w-[80%] rounded-lg border border-blue-400 bg-transparent py-2 pl-4 text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-300/50 md:w-[60%] dark:text-zinc-400"
                type="photo"
                placeholder="Photo URL"
                name="photo"
              />

              <div className="w-[100%] relative flex justify-center items-center">
                <input
                  className="w-[80%] rounded-lg border border-blue-400 bg-transparent py-2 pl-4 text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-300/50 md:w-[60%] dark:text-zinc-400"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-2xl text-white absolute right-14 top-2 lg:right-44 lg:top-30"
                >
                  {showPassword ? <IoMdEyeOff /> : <IoEyeSharp />}
                </button>
              </div>

              <div className="w-[100%] ">
                <label className="cursor-pointer label justify-start">
                  <input
                    type="checkbox"
                    name="terms"
                    className="ml-[44px] lg:ml-[160px] checkbox checkbox-success bg-gray-300 border-2 border-green-500"
                  />
                  <span className="label-text ml-2  text-white">
                    Accept Terms & Conditions
                  </span>
                </label>
              </div>
              <p className="text-[14px] text-gray-400">
                Already have an account ?{" "}
                <Link to="/login" href="#" className="text-blue-400">
                  Login In
                </Link>
              </p>
              <button
                className="uppercase w-[80%] rounded-lg bg-blue-400 px-6 py-2 font-medium text-white outline-none hover:bg-blue-500 md:w-[60%]"
                type="submit"
              >
                Submit
              </button>
            </form>

            <div className="my-8 flex items-center px-8">
              <hr className="flex-1 border-blue-400" />
              <div className="mx-4 text-blue-400">OR</div>
              <hr className="flex-1 border-blue-400" />
            </div>

            <button className="group mx-auto flex h-[50px] w-fit items-center overflow-hidden rounded-full shadow-md outline-none ring-1 ring-blue-400">
              <div className="relative z-20 flex h-full items-center bg-blue-400 px-4 text-lg text-white duration-300 group-hover:bg-transparent group-hover:text-blue-400">
                Signin with
              </div>
              <span className="flex h-full items-center px-4 text-xl font-bold bg-white text-red-400 duration-300 group-hover:bg-blue-400 group-hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 32 32"
                  className="size-5 fill-current"
                >
                  <path d="M16.318 13.714v5.484h9.078c-0.37 2.354-2.745 6.901-9.078 6.901-5.458 0-9.917-4.521-9.917-10.099s4.458-10.099 9.917-10.099c3.109 0 5.193 1.318 6.38 2.464l4.339-4.182c-2.786-2.599-6.396-4.182-10.719-4.182-8.844 0-16 7.151-16 16s7.156 16 16 16c9.234 0 15.365-6.49 15.365-15.635 0-1.052-0.115-1.854-0.255-2.651z"></path>
                </svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;

// -----------------------------------------------

// import { useContext, useState } from "react";
// import { AuthContext } from "./../Provider/AuthProvider";
// import { IoMdEyeOff } from "react-icons/io";
// import { IoEyeSharp } from "react-icons/io5";
// import { Link, useNavigate } from "react-router-dom";

// const Registration = () => {
//   const { createNewUser, setUser, updateUserProfile, GoogleLogin } =
//     useContext(AuthContext);

//   const [err, setErr] = useState("");
//   const [success, setSuccess] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const form = new FormData(e.target);
//     const name = form.get("name");
//     const email = form.get("email");
//     const password = form.get("password");
//     const photo = form.get("photo");
//     const terms = form.get("terms");

//     console.log(name, email, password, photo);

//     setErr("");
//     setSuccess(false);

//     if (password.length <= 6) {
//       setErr("Password must be more than 6 characters.");
//       // toast.warning("Password must be more than 6 characters.");
//       return;
//     }

//     if (!terms) {
//       setErr("Please Accept Terms & Condition");
//       // toast.warning("Please Accept Terms & Condition");
//       return;
//     }

//     const regex =
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
//     if (!regex.test(password)) {
//       setErr(
//         "Password must contain more than six characters, one number, one uppercase letter, and one special character."
//       );
//       // toast.warning(
//       //   "Password must contain more than six characters, one number, one uppercase letter, and one special character."
//       // );
//       return;
//     }

//     // Create new user
//     createNewUser(email, password)
//       .then((result) => {
//         const user = result.user;
//         setUser(user);
//         setSuccess(true);
//         toast.success("Sign up successfully.");
//         // console.log(user);

//         updateUserProfile({ displayName: name, photoURL: photo })
//           .then(() => {
//             navigate("/");
//             // console.log("Profile Update.");
//           })
//           .catch((error) => {
//             // console.log("ERROR IN PROFILE --", error);
//           });
//       })
//       .catch((error) => {
//         // console.log("ERROR IN REGISTER --", error.message);
//         // toast.warning(`Error: ${error.message}`);
//         setSuccess(false);
//       });
//   };

//   return (
//     <div className="flex justify-center items-center  ">
//       {/* Left Side: Image/Welcome Section */}

//       <div
//         className={`hidden md:flex w-full md:w-1/2 hero relative bg-cover bg-center h-[500px] items-center justify-center md:h-[690px] mr-7 text-white p-6`}
//         style={
//           {
//             // backgroundImage: `url(${img})`,
//           }
//         }
//       >
//         <div className="text-center text-blue-600 -mt-40">
//           <h1 className="text-4xl font-bold mb-4">Welcome!</h1>
//         </div>
//       </div>

//       <div className="card bg-gradient-to-r from-blue-500 to-purple-600 w-full max-w-sm shrink-0 shadow-2xl rounded-xl p-3">
//         <form onSubmit={handleSubmit} className="card-body  ">
//           <h1 className="text-xl font-semibold text-center">
//             Register your account
//           </h1>
//           <hr />
//           <div className="form-control">
//             <label className="label">
//               <span className="label-text font-semibold">Your Name</span>
//             </label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Enter your name"
//               className="input rounded-none bg-[white]"
//               required
//             />
//           </div>
//           <div className="form-control">
//             <label className="label">
//               <span className="label-text font-semibold">Photo URL</span>
//             </label>
//             <input
//               type="text"
//               name="photo"
//               placeholder="Enter your photo URL"
//               className="input rounded-none bg-[#F3F3F3]"
//               required
//             />
//           </div>
//           <div className="form-control">
//             <label className="label">
//               <span className="label-text font-semibold">Email address</span>
//             </label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Enter your email address"
//               className="input rounded-none bg-[white]"
//               required
//             />
//           </div>
//           <div className="form-control relative">
//             <label className="label">
//               <span className="label-text font-bold">Password</span>
//             </label>
//             <input
//               type={showPassword ? "text" : "password"}
//               name="password"
//               placeholder="Enter your password"
//               className="input rounded-none bg-[white]"
//               required
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="text-2xl absolute right-4 top-12"
//             >
//               {showPassword ? <IoMdEyeOff /> : <IoEyeSharp />}
//             </button>
//           </div>
//           <div className="form-control ">
//             <label className="cursor-pointer label justify-start ">
//               <input
//                 type="checkbox"
//                 name="terms"
//                 className="checkbox checkbox-success  bg-gray-300 border-2 border-green-500"
//               />
//               <span className="label-text ml-2 text-black">
//                 Accept Terms & Conditions
//               </span>
//             </label>
//           </div>

//           <div className="form-control mt-6">
//             <button
//               type="submit"
//               className="btn btn-active bg-lime-400 text-black font-bold rounded-lg"
//             >
//               Register
//             </button>
//           </div>

//           <div className="flex items-center justify-center my-4">
//             <div className="flex-grow border-t border-black"></div>
//             <span className="mx-4 text-black">OR</span>
//             <div className="flex-grow border-t border-black"></div>
//           </div>

//           {/* <div className="flex justify-center gap-1 mt-1 items-center w-full border-2 border-blue-500 bg-lime-300 rounded-xl py-1">
//             <img className="w-5 h-5 rounded-full" alt="img" />
//             <button
//               type="button"
//               onClick={() => {
//                 GoogleLogin()
//                   .then(() => {
//                     // toast.success("Google login successful");
//                     navigate("/");
//                   })
//                   .catch((error) => {
//                     // toast.warning("Google login unsuccessful");
//                   });
//               }}
//               className="text-sm py-1"
//             >
//               Login with Google
//             </button>
//           </div> */}
//         </form>

//         <p className="text-black font-thin text-center">
//           Already have an Account?{" "}
//           <Link
//             className="text-green-500  text-xl font-bold border-b-2 border-blue-700"
//             to="/login"
//           >
//             Login
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Registration;
