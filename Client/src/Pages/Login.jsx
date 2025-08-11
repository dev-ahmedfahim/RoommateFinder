import React, { useContext, useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../Context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  const { loginUser, googleLogin, loading, currentUser } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [localError, setLocalError] = useState("");

  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    if (currentUser) {
      navigate(from, { replace: true });
    }
  }, [currentUser, navigate, from]);

  const handleEmailPasswordLogin = async (e) => {
    e.preventDefault();
    setLocalError("");
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    if (!email || !password) {
      setLocalError("Please enter both email and password.");
      toast.error("Please enter both email and password.");
      return;
    }

    try {
      const userCredential = await loginUser(email, password);

      toast.success(`Successfully logged in as ${userCredential.user.email}!`);
      navigate(from, { replace: true });
    } catch (err) {
      console.error("Login failed:", err);
      setLocalError(
        err.message || "Failed to login. Please check your credentials."
      );
    }
  };

  const handleGoogleLogin = async () => {
    setLocalError("");
    try {
      const userCredential = await googleLogin();

      toast.success(
        `Successfully logged in as ${
          userCredential.user.displayName || userCredential.user.email
        }!`
      );
      navigate(from, { replace: true });
    } catch (err) {
      setLocalError(err.message || "Google login failed.");
      toast.error(err.message || "Google login failed.");
    }
  };

  return (
    <>
      <div className=" flex items-center justify-center min-h-[calc(100vh-398px)] bg-base-200">
        <div className=" w-full max-w-md p-4 rounded-md shadow sm:p-8 dark:bg-base-100 text-base-content">
          <h2 className="mb-3 text-3xl font-semibold text-center">
            Login to your account
          </h2>
          <p className="text-sm text-center dark:text-gray-600">
            Dont have account?
            <NavLink to={"/signup"} className="focus:underline hover:underline">
              Sign up here
            </NavLink>
          </p>
          <div className="my-6 space-y-4">
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              aria-label="Login with Google"
              type="button"
              className="flex items-center justify-center w-full p-4 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 dark:border-gray-600 focus:dark:ring-violet-600"
            >
              <FcGoogle size={25} />
              <p>Login with Google</p>
            </button>
          </div>
          <div className="flex items-center w-full my-4">
            <hr className="w-full dark:text-base-600" />
            <p className="px-3 dark:text-gray-600">OR</p>
            <hr className="w-full dark:text-base-600" />
          </div>
          <form
            onSubmit={handleEmailPasswordLogin}
            noValidate=""
            action=""
            className="space-y-8"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm">
                  Email address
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
              disabled={loading}
              className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 text-base-100 disabled:opacity-70"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;
