import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function UserForm({ onSubmitUser, editingUser, onCancelEdit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      surname: "",
      email: "",
      age: "",
      gender: "",
      role: "",
      password: "",
    },
  });

  useEffect(() => {
    if (editingUser) {
      reset({
        name: editingUser.name,
        surname: editingUser.surname,
        emaill: editingUser.email,
        age: editingUser.age,
        gender: editingUser.gender,
        role: editingUser.role,
        password: editingUser.password,
      });
    } else {
      reset({
        name: "",
        surname: "",
        age: "",
        gender: "",
        password: "",
      });
    }
  }, [editingUser, reset]);

  function onSubmit(data) {
    onSubmitUser(data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="border rounded p-4 mb-6">
      <h2 className="text-xl font-bold mb-4">
        {editingUser ? "Edit user" : "Create user"}
      </h2>

      <div className="mb-3">
        <input
          placeholder="Name"
          className="border p-2 w-full"
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
          })}
        />
        {errors.name && <p className="text-red-500">{errors.name.message}</p>}
      </div>

      <div className="mb-3">
        <input
          placeholder="Surname"
          className="border p-2 w-full"
          {...register("surname", {
            required: "Surname is required",
            minLength: {
              value: 2,
              message: "Surname must be at least 2 characters",
            },
          })}
        />
        {errors.surname && (
          <p className="text-red-500">{errors.surname.message}</p>
        )}
      </div>
      <div className="mb-3">
  <input
    type="email"
    placeholder="Email"
    className="border p-2 w-full"
    {...register("email", {
      required: "Email is required",
      pattern: {
        value: /^\S+@\S+$/i,
        message: "Invalid email address",
      },
    })}
  />
  {errors.email && (
    <p className="text-red-500">{errors.email.message}</p>
  )}
</div>

      <div className="mb-3">
        <input
          type="number"
          placeholder="Age"
          className="border p-2 w-full"
          {...register("age", {
            required: "Age is required",
            valueAsNumber: true,
            min: {
              value: 1,
              message: "Age must be at least 1",
            },
            max: {
              value: 120,
              message: "Age must be less than 121",
            },
          })}
        />
        {errors.age && <p className="text-red-500">{errors.age.message}</p>}
      </div>

      <div className="mb-3">
        <select
          className="border p-2 w-full"
          {...register("gender", {
            required: "Gender is required",
          })}
        >
          <option value="">Select gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {errors.gender && (
          <p className="text-red-500">{errors.gender.message}</p>
        )}
      </div>
      <div className="mb-3">
  <p className="mb-1">Role</p>

  <label className="mr-4">
    <input
      type="radio"
      value="admin"
      {...register("role", {
        required: "Role is required",
      })}
    />
    Admin
  </label>

  <label>
    <input
      type="radio"
      value="user"
      {...register("role")}
    />
    User
  </label>

  {errors.role && (
    <p className="text-red-500">{errors.role.message}</p>
  )}
</div>

      <div className="mb-4">
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />
        {errors.password && (
          <p className="text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="flex gap-3">
        <button type="submit" className="border px-4 py-2 rounded">
          {editingUser ? "Update" : "Submit"}
        </button>

        {editingUser && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}