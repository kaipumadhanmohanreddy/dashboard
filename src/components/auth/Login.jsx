// import { useState } from "react";

// import {
//   Link,
//   useNavigate,
// } from "react-router-dom";

// import Button from "../../components/common/Button";
// import Input from "../../components/common/Input";

// import PasswordInput from "../../components/auth/PasswordInput";

// import AuthLayout from "../../components/auth/AuthLayout";

// import AuthCard from "../../components/auth/AuthCard";

// import { useAuth } from "../../context/AuthContext";

// const Login = () => {
//   const navigate = useNavigate();

//   const { login } = useAuth();

//   const [loading, setLoading] =
//     useState(false);

//   const [error, setError] =
//     useState("");

//   const [formData, setFormData] =
//     useState({
//       email: "",
//       password: "",
//     });

//   // Handle Change
//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]:
//         e.target.value,
//     });
//   };

//   // Validation
//   const validateForm = () => {
//     if (!formData.email) {
//       return "Email is required";
//     }

//     if (!formData.password) {
//       return "Password is required";
//     }

//     if (
//       formData.password.length < 6
//     ) {
//       return "Password must be at least 6 characters";
//     }

//     return "";
//   };

//   // Submit
//   const handleSubmit = async (
//     e
//   ) => {
//     e.preventDefault();

//     const validationError =
//       validateForm();

//     if (validationError) {
//       setError(validationError);

//       return;
//     }

//     try {
//       setLoading(true);

//       setError("");

//       // Fake API delay
//       await new Promise((resolve) =>
//         setTimeout(resolve, 1500)
//       );

//       login();

//       navigate("/");
//     } catch (err) {
//       setError(
//         "Something went wrong"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <AuthLayout
//       title="Welcome Back"
//       subtitle="Login to continue managing your productivity."
//     >
//       <AuthCard>
//         <form
//           onSubmit={handleSubmit}
//           className="space-y-6"
//         >
//           {/* Error */}
//           {error && (
//             <div
//               className="
//                 p-4
//                 rounded-2xl
//                 bg-red-100
//                 text-red-600
//                 text-sm
//               "
//             >
//               {error}
//             </div>
//           )}

//           {/* Email */}
//           <Input
//             label="Email"
//             type="email"
//             name="email"
//             autoComplete="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Enter your email"
//           />

//           {/* Password */}
//           <PasswordInput
//             label="Password"
//             name="password"
//             autoComplete="current-password"
//             value={formData.password}
//             onChange={handleChange}
//             placeholder="Enter your password"
//           />

//           {/* Forgot Password */}
//           <div className="text-right">
//             <Link
//               to="/forgot-password"
//               className="
//                 text-sm
//                 text-blue-600
//                 hover:underline
//               "
//             >
//               Forgot Password?
//             </Link>
//           </div>

//           {/* Submit */}
//           <Button
//             type="submit"
//             disabled={loading}
//             className="w-full"
//           >
//             {loading
//               ? "Logging in..."
//               : "Login"}
//           </Button>

//           {/* Signup */}
//           <p
//             className="
//               text-center
//               text-sm
//               text-gray-500
//               dark:text-gray-400
//             "
//           >
//             Don’t have an account?{" "}

//             <Link
//               to="/signup"
//               className="
//                 text-blue-600
//                 font-medium
//                 hover:underline
//               "
//             >
//               Signup
//             </Link>
//           </p>
//         </form>
//       </AuthCard>
//     </AuthLayout>
//   );
// };

// export default Login;