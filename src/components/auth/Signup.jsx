// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// import AuthLayout from "../../components/auth/AuthLayout";
// import AuthCard from "../../components/auth/AuthCard";

// import Input from "../../components/common/Input";
// import Button from "../../components/common/Button";

// import PasswordInput from "../../components/auth/PasswordInput";

// const Signup = () => {
//   const navigate = useNavigate();

//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const validateForm = () => {
//     let newErrors = {};

//     if (!formData.name) {
//       newErrors.name = "Name is required";
//     }

//     if (!formData.email) {
//       newErrors.email = "Email is required";
//     }

//     if (formData.password.length < 6) {
//       newErrors.password =
//         "Password must be at least 6 characters";
//     }

//     if (
//       formData.password !==
//       formData.confirmPassword
//     ) {
//       newErrors.confirmPassword =
//         "Passwords do not match";
//     }

//     setErrors(newErrors);

//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!validateForm()) return;

//     setLoading(true);

//     setTimeout(() => {
//       setLoading(false);

//       navigate("/dashboard");
//     }, 1500);
//   };

//   return (
//     <AuthLayout>
//       <AuthCard
//         title="Create Account"
//         subtitle="Signup to continue"
//       >
//         <form
//           onSubmit={handleSubmit}
//           className="space-y-5"
//         >
//           <Input
//             label="Full Name"
//             type="text"
//             name="name"
//             placeholder="Enter your name"
//             value={formData.name}
//             onChange={handleChange}
//             error={errors.name}
//           />

//           <Input
//             label="Email"
//             type="email"
//             name="email"
//             placeholder="Enter your email"
//             value={formData.email}
//             onChange={handleChange}
//             error={errors.email}
//           />

//           <PasswordInput
//             label="Password"
//             name="password"
//             autoComplete="new-password"
//             placeholder="Create password"
//             value={formData.password}
//             onChange={handleChange}
//             error={errors.password}
//           />

//           <PasswordInput
//             label="Confirm Password"
//             name="confirmPassword"
//             placeholder="Confirm password"
//             value={formData.confirmPassword}
//             onChange={handleChange}
//             error={errors.confirmPassword}
//           />

//           <Button
//             type="submit"
//             loading={loading}
//           >
//             Signup
//           </Button>

//           <p className="text-center text-sm text-gray-600">
//             Already have an account?{" "}
//             <Link
//               to="/login"
//               className="
//                 text-blue-600
//                 font-medium
//                 hover:underline
//               "
//             >
//               Login
//             </Link>
//           </p>
//         </form>
//       </AuthCard>
//     </AuthLayout>
//   );
// };

// export default Signup;