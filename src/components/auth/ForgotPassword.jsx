// import { useState } from "react";
// import { Link } from "react-router-dom";

// import AuthLayout from "../../components/auth/AuthLayout";
// import AuthCard from "../../components/auth/AuthCard";

// import Input from "../../components/common/Input";
// import Button from "../../components/common/Button";

// const ForgotPassword = () => {
//   const [loading, setLoading] = useState(false);

//   const [email, setEmail] = useState("");

//   const [error, setError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!email) {
//       setError("Email is required");
//       return;
//     }

//     setError("");

//     setLoading(true);

//     setTimeout(() => {
//       setLoading(false);

//       alert("Reset link sent!");
//     }, 1500);
//   };

//   return (
//     <AuthLayout>
//       <AuthCard
//         title="Forgot Password"
//         subtitle="Reset your password"
//       >
//         <form
//           onSubmit={handleSubmit}
//           className="space-y-5"
//         >
//           <Input
//             label="Email"
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) =>
//               setEmail(e.target.value)
//             }
//             error={error}
//           />

//           <Button
//             type="submit"
//             loading={loading}
//           >
//             Send Reset Link
//           </Button>

//           <p className="text-center text-sm text-gray-600">
//             Back to{" "}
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

// export default ForgotPassword;