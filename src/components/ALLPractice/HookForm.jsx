import React from "react";
import { useForm } from "react-hook-form";

const HookForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmitData = (data) => {
    console.log("Form Data:", data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmitData)}
      className="max-w-lg mx-auto bg-white shadow-xl shadow-blue-500 rounded-2xl p-8 space-y-5 mt-10"
    >
      <h2 className="text-2xl font-bold text-center text-gray-800">
        Full Detail Form
      </h2>

      {/* Name */}
      <div>
        {/* <label className="block text-sm font-medium text-gray-700">Name</label> */}
        <label htmlFor="name" className="block text-md font-monospace font-medium text-gray-700">Name</label>

        <input
          {...register("name", { required: "Name is required" })}
          className="mt-1 block w-full border rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-300 hover:bg-gray-50"
          placeholder="Your name"
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email address",
            },
          })}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
          placeholder="Your email"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            type="password"
            {...register("password", {
          required: "Password is required",
          minLength: { value: 6, message: "Minimum 6 characters" },
          maxLength: { value: 13, message: "Maximum 13 characters allowed" },
          validate: {
            hasUppercase: value => /[A-Z]/.test(value) || "Must contain uppercase letter",
            hasLowercase: value => /[a-z]/.test(value) || "Must contain lowercase letter",
            hasNumber: value => /\d/.test(value) || "Must contain a number",
            hasSpecialChar: value => /[!@#$%^&*]/.test(value) || "Must contain special character"
          },
          onChange: (e) => console.log("Password changing:", e.target.value),
          onBlur: () => console.log("Password field blurred")
            })}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
            placeholder="Password"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Age */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Age</label>
        <input
          type="number"
          {...register("age", {
            valueAsNumber: true,
            min: { value: 18, message: "Must be at least 18" },
          })}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
          placeholder="Your age"
        />
        {errors.age && (
          <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>
        )}
      </div>

      {/* Gender */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Gender
        </label>
        <select
          {...register("gender", { required: "Gender is required" })}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
        >
          <option value="">Select...</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {errors.gender && (
          <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
        )}
      </div>

      {/* Bio */}
      <div>
        <label className="block text-sm font-medium text-gray-700">Bio</label>
        <textarea
          {...register("bio")}
          placeholder="Tell us something about you"
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring focus:ring-blue-200"
        />
      </div>

      {/* Terms */}
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          {...register("terms", { required: "You must accept the terms" })}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label className="ml-2 text-sm text-gray-700">
          I agree to the terms and conditions
        </label>
      </div>
      {errors.terms && (
        <p className="text-red-500 text-sm mt-1">{errors.terms.message}</p>
      )}

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition duration-200"
      >
        Submit
      </button>
      <button
        type="submit"
        className="mt-2 w-full  bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition duration-200"
      >
        Reset Form 
      </button>
    </form>
  );
};

export default HookForm;
