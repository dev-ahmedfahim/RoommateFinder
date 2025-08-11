import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../Context/AuthContext";
import toast from "react-hot-toast";

const SignUp = () => {
  const { createUser, googleLogin, loading ,theme} = useContext(AuthContext);

  const navigate = useNavigate();
  const [localError, setLocalError] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    setLocalError("");
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    const fullName = form.FullName.value;
    const photoURL = form.photoURL.value;

    if (password.length < 6) {
      
      const msg = "Password must be at least 6 characters long.";
      toast.error(msg);
      setLocalError(msg);
      return; 
    }
    if (!/[A-Z]/.test(password)) {
      //
      const msg = "Password must contain at least one uppercase letter.";
      toast.error(msg);
      setLocalError(msg);
      return;
    }
    if (!/[a-z]/.test(password)) {
      //
      const msg = "Password must contain at least one lowercase letter.";
      toast.error(msg);
      setLocalError(msg);
      return;
    }

    createUser(email, password, fullName, photoURL)
      .then((userCredential) => {
        // Signed up
        const user = userCredential.user;

        toast.success("Account created successfully!");
        navigate("/");
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error(`Error: ${errorMessage}`);
      });
  };
  const handleGoogleSignUp = async () => {
    setLocalError("");
    try {
      const userCredential = await googleLogin();
      toast.success(`Signed up as ${userCredential.user.displayName}!`);
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Google sign-up failed.");
      setLocalError(err.message || "Google sign-up failed.");
    }
  };
  return (
    <>
      <div className="py-12 flex items-center justify-center min-h-[calc(100vh-398px)] bg-base-200">
        <div className="w-full max-w-md p-4 rounded-md shadow sm:p-8 bg-base-100 text-base-content">
          <h2 className="mb-3 text-3xl font-semibold text-center">
            Create an Account
          </h2>
          <p className="text-sm text-center dark:text-gray-600">
            Already Have an account?
            <NavLink to={"/login"} className="focus:underline hover:underline">
              Login here
            </NavLink>
          </p>
          <div className="my-6 space-y-4">
            <button
              onClick={handleGoogleSignUp}
              disabled={loading}
              aria-label="Login with Google"
              type="button"
              className="flex items-center justify-center w-full p-4 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 dark:border-gray-600 focus:dark:ring-violet-600"
            >
              <FcGoogle size={25} />
              <p>Sign up with Google</p>
            </button>
          </div>
          <div className="flex items-center w-full my-4">
            <hr className="w-full dark:text-gray-600" />
            <p className="px-3 dark:text-gray-600">OR</p>
            <hr className="w-full dark:text-gray-600" />
          </div>
          <form
            onSubmit={handleSignUp}
            noValidate=""
            action=""
            className="space-y-8"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm">
                  Name
                </label>
                <input
                  type="text"
                  name="FullName"
                  id="FullName"
                  placeholder="Leroy Jenkins"
                  className="w-full px-3 py-2 border border-base-300 bg-base-100 text-base-content rounded-md focus:border-primary focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="leroy@jenkins.com"
                  className="w-full px-3 py-2 border border-base-300 bg-base-100 text-base-content rounded-md focus:border-primary focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm">
                  Photo URL
                </label>
                <input
                  type="text"
                  name="photoURL"
                  id="photoURL"
                  placeholder="https://example.com/photo.jpg"
                  className="w-full px-3 py-2 border border-base-300 bg-base-100 text-base-content rounded-md focus:border-primary focus:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label htmlFor="password" className="text-sm">
                    Password
                  </label>
                </div>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="*****"
                  className="w-full px-3 py-2 border border-base-300 bg-base-100 text-base-content rounded-md focus:border-primary focus:ring-primary"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 text-base-100"
            >
              Sign up
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default SignUp;
