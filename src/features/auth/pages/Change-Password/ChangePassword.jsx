import { Button, FloatingLabel } from "flowbite-react";
import { useState } from "react";

export default function ChangePassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  function togglePassword() {
    setShowPassword(!showPassword);
  }
  function toggleNewPassword() {
    setShowNewPassword(!showNewPassword);
  }
  return (
    <section className="flex justify-center items-start relative">
      <div className="w-75 sm:w-125 p-5 bg-white rounded-2xl relative">
        <h2 className="font-extrabold text-xl sm:text-2xl text-blue-500 mb-2">
          Change Your Password
        </h2>
        <p className="font-normal text-[14px] text-gray-400">
          Change your password easily.
        </p>

        <form className="py-3 h-fit overflow-y-auto scrollbar-none">
          {/* password */}
          <div className="mb-6">
            <div className="relative z-0 w-full  group">
              <FloatingLabel
                variant="standard"
                label="Password"
                type={showPassword ? "text" : "password"}
                className="text-black!"
              />

              <i
                onClick={togglePassword}
                className={`fa-solid absolute inset-e-0 top-1/2 text-gray-400 text-[14px] cursor-pointer ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
              ></i>
            </div>
          </div>

          {/* newPassword */}
          <div className="mb-6">
            <div className="relative z-0 w-full  group">
              <FloatingLabel
                variant="standard"
                label="New Password"
                type={showNewPassword ? "text" : "password"}
                className="text-black!"
              />

              <i
                onClick={toggleNewPassword}
                className={`fa-solid absolute inset-e-0 top-1/2 text-gray-400 text-[14px] cursor-pointer ${showNewPassword ? "fa-eye-slash" : "fa-eye"}`}
              ></i>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center">
            <Button
              type="submit"
              className="text-white bg-brand box-border disabled:cursor-not-allowed! disabled:bg-gray-600! border border-transparent hover:bg-brand-strong shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5"
            >
              Change Password
            </Button>

            <Button
              type="button"
              className="text-gray-700! bg-gray-200! box-border border border-transparent hover:bg-gray-700! hover:text-white! shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
